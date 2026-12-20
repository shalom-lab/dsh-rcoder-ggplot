import { randomUUID } from 'node:crypto'
import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { PLUGIN_DIR, truncate } from './config.js'
import { runProcess } from './r-runtime.js'

export function safeSegment(value) {
  return String(value ?? '').replace(/[^A-Za-z0-9_-]+/g, '_').slice(0, 96) || 'data'
}

function dataExtension(name) {
  const match = String(name ?? '').toLowerCase().match(/\.([a-z0-9]+)$/)
  const extension = match?.[1] ?? ''
  return ['csv', 'tsv', 'xlsx', 'xls', 'txt', 'md'].includes(extension) ? extension : ''
}

export async function saveDataFile(conversationId, file, baseDir = PLUGIN_DIR) {
  const extension = dataExtension(file?.name)
  if (!extension) throw new Error('只支持 CSV、TSV、XLSX、XLS、TXT、MD 文件。')
  const base = path.basename(String(file.name ?? `data.${extension}`)).replace(/[^\w.-]+/g, '_')
  const directory = path.join(baseDir, '.rcoder', 'data', safeSegment(conversationId))
  if (typeof file.path === 'string' && !file.data) {
    const existing = await fs.realpath(file.path)
    const root = await fs.realpath(directory)
    if (path.dirname(existing) !== root || dataExtension(existing) !== extension) throw new Error('附件不属于当前对话。')
    const stat = await fs.stat(existing)
    if (!stat.isFile() || !stat.size || stat.size > 25 * 1024 * 1024) throw new Error('附件无效或超过 25MB。')
    return { name: base, extension, size: stat.size, path: existing.replace(/\\/g, '/') }
  }
  const target = path.join(directory, `${randomUUID()}-${base}`)
  const bytes = Buffer.from(String(file.data ?? ''), 'base64')
  if (!bytes.length) throw new Error('数据文件为空。')
  if (bytes.length > 25 * 1024 * 1024) throw new Error('数据文件超过 25MB。')
  await fs.mkdir(directory, { recursive: true })
  await fs.writeFile(target, bytes, { flag: 'wx' })
  return {
    name: base,
    extension,
    size: bytes.length,
    path: target.replace(/\\/g, '/'),
  }
}

const DATA_INSPECT_SCRIPT = String.raw`
args <- commandArgs(trailingOnly = TRUE)
file <- args[[1]]
ext <- tolower(args[[2]])
read_any <- function(file, ext) {
  if (ext == "csv") {
    tryCatch(
      utils::read.csv(file, check.names = FALSE, fileEncoding = "UTF-8-BOM"),
      error = function(e) utils::read.csv(file, check.names = FALSE, fileEncoding = "GBK")
    )
  } else if (ext %in% c("tsv", "txt")) {
    utils::read.delim(file, check.names = FALSE, fileEncoding = "UTF-8")
  } else {
    readxl::read_excel(file)
  }
}
df <- read_any(file, ext)
cat("ROWS\t", nrow(df), "\n", sep = "")
cat("COLS\t", ncol(df), "\n", sep = "")
cat("COLUMNS\t", paste(names(df), collapse = "\t"), "\n", sep = "")
cat("CLASSES\t", paste(vapply(df, function(x) class(x)[1], character(1)), collapse = "\t"), "\n", sep = "")
cat("PREVIEW\n")
print(utils::head(df, 8))
`

export async function inspectDataFile(saved, detector, installer, settings, signal) {
  if (['txt', 'md'].includes(saved.extension)) {
    const bytes = await fs.readFile(saved.path)
    let text = bytes.toString('utf8')
    if (text.includes('\uFFFD')) {
      try {
        text = new TextDecoder('gbk').decode(bytes)
      } catch {}
    }
    const lines = text.split(/\r?\n/).length
    return {
      ...saved,
      kind: 'text',
      chars: text.length,
      lines,
      preview: truncate(text, 6000),
    }
  }
  const status = await detector.status(settings)
  if (!status.found) return { ...saved, error: status.error ?? '未找到 R，无法读取数据文件。' }
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'rcoder-inspect-'))
  const scriptFile = path.join(dir, 'inspect.R')
  await fs.writeFile(scriptFile, DATA_INSPECT_SCRIPT, 'utf8')
  const runInspect = () => runProcess(status.script, [scriptFile, saved.path, saved.extension], { timeout: 60000, signal })
  try {
    let result = await runInspect()
    if (result.code !== 0 && ['xlsx', 'xls'].includes(saved.extension)) {
      if (settings.autoInstall !== false && /no package called [‘'"]readxl[’'"]/i.test(`${result.stdout}\n${result.stderr}`)) {
        await installer.install(['readxl'], settings, signal)
        result = await runInspect()
      }
    }
    if (result.code !== 0) {
      await fs
        .appendFile(
          path.join(PLUGIN_DIR, '.rcoder', 'inspect.log'),
          `${new Date().toISOString()} code=${result.code} stdout=${JSON.stringify(result.stdout)} stderr=${JSON.stringify(result.stderr)} args=${JSON.stringify([saved.path, saved.extension])}\n`,
        )
        .catch(() => {})
      return { ...saved, error: truncate(result.stderr || result.stdout, 4000) }
    }
    const lines = result.stdout.split(/\r?\n/)
    const rows = Number((lines.find((line) => line.startsWith('ROWS\t')) ?? '').split('\t')[1]) || 0
    const cols = Number((lines.find((line) => line.startsWith('COLS\t')) ?? '').split('\t')[1]) || 0
    const columnsLine = lines.find((line) => line.startsWith('COLUMNS\t'))
    const columns = columnsLine ? columnsLine.split('\t').slice(1).filter(Boolean) : []
    const classesLine = lines.find((line) => line.startsWith('CLASSES\t'))
    const classes = classesLine ? classesLine.split('\t').slice(1).filter(Boolean) : []
    const previewIndex = lines.findIndex((line) => line === 'PREVIEW')
    const preview = previewIndex >= 0 ? truncate(lines.slice(previewIndex + 1).join('\n'), 5000) : ''
    return { ...saved, kind: 'table', rows, cols, columns, classes, preview }
  } finally {
    await fs.rm(dir, { recursive: true, force: true }).catch(() => {})
  }
}
