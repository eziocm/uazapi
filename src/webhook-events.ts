/**
 * UAZAPI SDK - Helpers para eventos de webhook/SSE
 */

import type { WebhookEventName, WebhookPayloads } from './api-types'

/** Lista de todos os eventos documentados no contrato da API. */
export const WEBHOOK_EVENTS = [
  'connection',
  'history',
  'messages',
  'messages_update',
  'newsletter_messages',
  'status_posts',
  'call',
  'contacts',
  'presence',
  'groups',
  'labels',
  'chats',
  'chat_labels',
  'sender',
] as const satisfies readonly WebhookEventName[]

/**
 * Type guard que estreita um payload recebido (webhook ou SSE) pelo `EventType`.
 *
 * @example
 * ```typescript
 * app.post('/webhook', (req, res) => {
 *   if (isWebhookEvent(req.body, 'messages')) {
 *     console.log(req.body.message?.chatid)
 *   }
 *   res.sendStatus(200)
 * })
 * ```
 */
export function isWebhookEvent<E extends WebhookEventName>(
  payload: unknown,
  event: E
): payload is WebhookPayloads[E] {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    (payload as { EventType?: unknown }).EventType === event
  )
}
