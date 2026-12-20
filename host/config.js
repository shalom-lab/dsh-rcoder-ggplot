import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const PLUGIN_DIR = fileURLToPath(new URL('../', import.meta.url))
export const ROUTE = '/api/rcoder'
export const MAX_BODY_BYTES = 160 * 1024 * 1024
export const MAX_IMAGES = 4
export const MAX_OUTPUT_CHARS = 24000
export const DEFAULT_TIMEOUT_SECONDS = 90
export function createSettingsStore() {
  let cache
  // Keep the UI preference beside the installed plugin. A profile-installed
  // bundle is linked from its workspace checkout, so this remains a normal
  // project file instead of hidden state inside the DSH profile.
  const file = () => path.join(PLUGIN_DIR, '.rcoder', 'settings.json')
  const defaults = () => ({
    rPath: process.env.RCODER_R_PATH ?? '',
    autoRun: true,
    visualRefinement: true,
    timeoutSeconds: DEFAULT_TIMEOUT_SECONDS,
    autoInstall: true,
    cranMirror: 'https://cloud.r-project.org',
  })
  return {
    async load() {
      if (cache) return cache
      let stored = {}
      try {
        stored = JSON.parse(await fs.readFile(file(), 'utf8'))
      } catch {}
      cache = { ...defaults(), ...stored }
      if (!cache.rPath && process.env.R_HOME) cache.rPath = process.env.R_HOME
      return cache
    },
    async save(patch) {
      const current = await this.load()
      const next = { ...current, ...patch, updatedAt: new Date().toISOString() }
      await fs.mkdir(path.dirname(file()), { recursive: true })
      await fs.writeFile(file(), JSON.stringify(next, null, 2), 'utf8')
      cache = next
      return next
    },
    location: file,
  }
}

export function truncate(value, max) {
  const text = String(value ?? '')
  if (text.length <= max) return text
  return `${text.slice(0, max)}\n…（输出已截断）`
}
