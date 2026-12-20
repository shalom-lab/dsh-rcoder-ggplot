import { truncate } from './config.js'
import { effortFor } from './model.js'
import { ReviewFormatError, parseVisualReview, reviewRunSummary, normalizeChartMetadata, repairedScript } from './response.js'
import { repairPrompt, reviewPrompt } from './prompts.js'

const MAX_R_REPAIR_ATTEMPTS = 5

// A single turn shares repair and duplicate limits across initial and candidate plots.
export function createRefinement({ runner, timeoutSeconds, canvas, controller, stream, generate, model, promptParts, refs, prompt, ctx }) {
  const attemptedScripts = new Set()
  const renderPlot = (plotCode) => runner.run(plotCode, {
    signal: controller.signal,
    timeoutSeconds,
    canvas,
    onInstall: (packages) => stream.send({ type: 'status', phase: 'installing', packages }),
  })
  let repairAttempts = 0
  let retriedEmpty = false
  const repairPlot = async (plotCode, plotRun, { differences = [] } = {}) => {
    attemptedScripts.add(plotCode.trim())
    const diagnostics = new Set()
    let fullScriptOnly = false
    while (repairAttempts < MAX_R_REPAIR_ATTEMPTS) {
      const empty = plotRun.ok && !plotRun.plots?.length
      if (empty) {
        // A text-only analysis can legitimately produce just stdout.
        if (retriedEmpty || (!refs.length && plotRun.stdout?.trim() && !/图|plot|chart|graph|ggplot|绘制|可视化/i.test(prompt + '\n' + plotCode))) break
        retriedEmpty = true
      } else {
        if (plotRun.ok || plotRun.code !== 'R_ERROR') break
        const diagnostic = (plotRun.stderr || plotRun.error || '').trim()
        if (diagnostic && diagnostics.has(diagnostic)) break
        diagnostics.add(diagnostic)
      }
      if (controller.signal.aborted) throw new Error('已停止生成')
      repairAttempts += 1
      stream.send({ type: 'status', phase: 'repairing' })
      try {
        const repairText = await generate({
          provider: model.provider,
          model: model.model,
          system: repairPrompt(fullScriptOnly),
          messages: [{ role: 'user', content: [{
            type: 'text',
            text: [...promptParts,
              empty ? 'The script finished without a visible chart. Render the plot on the existing device, using the correct print or draw call. Do not open another device.' : '',
              differences.length ? `视觉微调目标：${differences.join('; ')}` : '',
              `修复尝试 ${repairAttempts}/${MAX_R_REPAIR_ATTEMPTS}。请按要求修复脚本。\n\n失败的 R 代码：\n\`\`\`r\n${plotCode}\n\`\`\`\n\nstderr：\n${truncate(plotRun.stderr || plotRun.error, 6000)}\n\nstdout：\n${truncate(plotRun.stdout, 2000)}`,
            ].filter(Boolean).join('\n\n'),
          }] }],
          maxTokens: 32768,
          ...(effortFor(model, 'low') === undefined ? {} : { reasoningEffort: effortFor(model, 'low') }),
        }, controller.signal)
        const revised = repairedScript(plotCode, repairText)
        if (!revised && !fullScriptOnly && repairText.trim().startsWith('```json')) {
          fullScriptOnly = true
          diagnostics.clear()
          continue
        }
        if (!revised || attemptedScripts.has(revised.trim())) break
        attemptedScripts.add(revised.trim())
        stream.send({ type: 'status', phase: 'running-repair' })
        const revisedRun = await renderPlot(revised)
        if (controller.signal.aborted) throw new Error('已停止生成')
        if (empty && (!revisedRun.ok || !revisedRun.plots?.length)) break
        plotCode = revised
        plotRun = revisedRun
      } catch (error) {
        if (controller.signal.aborted) throw error
        console.warn('[rcoder] R repair stopped:', truncate(error?.message ?? error, 1000))
        break
      }
    }
    return { code: plotCode, run: plotRun }
  }

  async function refine({ code, run, title, metadata }) {
    // Review only successful renders with a reference and a vision-capable model.
    // Two edits maximum; the final render is reviewed once more without another edit.
    const visualReview = { rounds: [], versions: [], passed: false }
    let best = { code, run, title, metadata: { ...metadata }, reviewIndex: undefined }
    const attachments = new WeakMap()
    async function addPlots(content, result, label) {
      for (const plot of result.plots.slice(0, 2)) {
        controller.signal.throwIfAborted()
        if (!attachments.has(plot)) {
          const match = plot.dataUrl.match(/^data:([^;]+);base64,(.+)$/s)
          if (!match) throw new Error('无法读取渲染图片')
          attachments.set(plot, await ctx.attachments.saveImage({
            data: Buffer.from(match[2], 'base64'), mediaType: match[1], name: plot.name,
          }))
        }
        content.push({ type: 'text', text: label + ': ' + plot.name }, { type: 'image', attachment: attachments.get(plot) })
      }
    }
    let candidatePending = false
    visualReview.versions.push({ code, run: reviewRunSummary(run) })
    for (let round = 0; round <= 2; round += 1) {
      if (controller.signal.aborted) throw new Error('已停止生成')
      try {
        stream.send({ type: 'status', phase: 'reviewing', round })
        const finalRound = round === 2
        const reviewContent = [{ type: 'text', text: `${promptParts.join('\n\n')}\n\n当前代码：\n${code}\n\n以下先提供参考图，再提供当前渲染图。已微调 ${round}/2 次。` }]
        for (const ref of refs) {
          reviewContent.push({ type: 'text', text: 'REFERENCE IMAGE' }, { type: 'image', attachment: ref })
        }
        if (run.plots.length > 2 || best.run.plots.length > 2) {
          reviewContent.push({ type: 'text', text: 'Only the first two pages of each multi-page result are shown. Preserve the remaining pages and their plotting code.' })
        }
        await addPlots(reviewContent, run, 'CURRENT RENDER')
        if (candidatePending) {
          if (!finalRound) reviewContent.push({ type: 'text', text: 'PREVIOUS ACCEPTED CODE:\n' + best.code })
          await addPlots(reviewContent, best.run, 'PREVIOUS ACCEPTED RENDER')
        }
        let reviewRequest = {
          provider: model.provider, model: model.model, system: reviewPrompt(finalRound),
          messages: [{ role: 'user', content: reviewContent }], maxTokens: 32768,
        }
        let review
        for (let attempt = 0; attempt < 2; attempt++) {
          const response = await generate(reviewRequest, controller.signal)
          if (controller.signal.aborted) throw new Error('已停止生成')
          try {
            review = parseVisualReview(response, finalRound)
            break
          } catch (error) {
            // Only format failures get a corrective request; transport/R failures use existing fallbacks.
            if (!(error instanceof ReviewFormatError) || attempt === 1) throw error
            visualReview.formatRetries = (visualReview.formatRetries || 0) + 1
            // Regenerate with the original evidence in one user message. Some providers
            // require replay state for assistant turns and cannot reuse synthetic ones.
            reviewRequest = {
              ...reviewRequest,
              messages: [{ role: 'user', content: [...reviewContent, {
                type: 'text',
                text: `The previous response failed format validation:\n${error.issues.map(issue => `- ${issue}`).join('\n')}\nReview the same images and return a complete response. Use one fenced json block containing pass, comparison, differences and optional metadata. ${finalRound ? 'Return JSON only.' : 'Put the complete R script in a separate fenced r block when pass=false.'}`,
              }] }],
            }
          }
        }
        if (controller.signal.aborted) throw new Error('已停止生成')
        const accepted = !candidatePending || review.comparison === 'better'
        visualReview.rounds.push({ round, pass: review.pass, differences: review.differences, comparison: review.comparison || 'unknown', accepted })
        if (!accepted) break
        if (review.metadata) {
          const current = normalizeChartMetadata(review.metadata)
          if (current.title) { title = current.title; metadata.title = title }
          if (current.category) metadata.category = current.category
          if (current.tags.length) metadata.tags = current.tags
        }
        best = { code, run, title, metadata: { ...metadata }, reviewIndex: visualReview.rounds.length - 1 }
        stream.send({ type: 'review', round, pass: review.pass, differences: review.differences })
        visualReview.passed = review.pass
        if (candidatePending) {
          stream.send({ type: 'code', code, refined: true })
          stream.send({ type: 'run', run, refined: true })
        }
        if (review.pass || finalRound || attemptedScripts.has(review.code.trim())) break
        stream.send({ type: 'status', phase: 'refining', round: round + 1 })
        const candidateCode = review.code.trim()
        const candidateRun = await renderPlot(candidateCode)
        if (controller.signal.aborted) throw new Error('已停止生成')
        const candidate = await repairPlot(candidateCode, candidateRun, { differences: review.differences })
        visualReview.versions.push({ code: candidate.code, run: reviewRunSummary(candidate.run) })
        if (controller.signal.aborted) throw new Error('已停止生成')
        if (!candidate.run.ok || !candidate.run.plots?.length) break
        code = candidate.code
        run = candidate.run
        candidatePending = true
      } catch (error) {
        if (controller.signal.aborted) throw error
        console.warn('[rcoder] Visual refinement stopped:', truncate(error?.message ?? error, 1000))
        break
      }
    }
    // A candidate is provisional until its pixels have been compared with the best version.
    code = best.code
    run = best.run
    title = best.title
    metadata = best.metadata
    visualReview.selectedRound = best.reviewIndex

    return { code, run, title, metadata, visualReview }
  }
  return { renderPlot, repairPlot, refine }
}
