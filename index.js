/**
 * Rcoder — host half.
 *
 * Provides the local R bridge for the Rcoder Web UI:
 *   - discovers/validates a local Rscript installation,
 *   - persists the chosen path next to the active workspace,
 *   - runs generated R code in a disposable directory and returns PNG plots,
 *   - streams a vision-capable model response for chart replication.
 */
import { ROUTE, createSettingsStore } from './host/config.js'
import { createDetector, createInstaller, createRunner } from './host/r-runtime.js'
import { createConversations } from './host/conversations.js'
import { createHandler } from './host/routes.js'

export const inject = ['webServer', 'connection', 'llm', 'attachments', 'agentDefaultModel']

export function apply(ctx) {
  const settingsStore = createSettingsStore()
  const detector = createDetector()
  const installer = createInstaller(detector, settingsStore)
  const runner = createRunner(detector, settingsStore, installer)
  const conversations = createConversations()
  const activeChats = new Map()
  const services = { ctx, settingsStore, detector, installer, runner, conversations, activeChats }
  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'prefix',
        path: ROUTE,
        auth: 'required',
        handler: createHandler(ctx, services),
      }),
    'rcoder: HTTP bridge',
  )
}
