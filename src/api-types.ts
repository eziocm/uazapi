/**
 * UAZAPI SDK - Helpers de tipo sobre o contrato OpenAPI
 *
 * Extraem body, resposta, query e path de qualquer operação do spec gerado
 * em `src/generated/openapi.ts`. Use quando precisar de um tipo que não tem
 * alias nomeado:
 *
 * @example
 * ```typescript
 * import type { RequestBody, ResponseBody } from '@eziocm/uazapi'
 *
 * type Body = RequestBody<'sendText'>
 * type Res = ResponseBody<'sendText'>
 * ```
 */

import type { operations, webhooks } from './generated/openapi'

/** Identificador de qualquer operação do contrato (o `operationId` do OpenAPI). */
export type OperationId = keyof operations

type JsonOf<C> = C extends { 'application/json': infer B } ? B : never
type ContentOf<R> = R extends { content: infer C }
  ? JsonOf<C>
  : R extends { content?: infer C }
    ? JsonOf<NonNullable<C>>
    : never

/** Converte `never` em `void` (respostas sem corpo, como 204). */
export type OrVoid<T> = [T] extends [never] ? void : T

type SuccessStatus = 200 | 201 | 202 | 203 | 204 | 206 | 207

/** Corpo JSON da requisição de uma operação. */
export type RequestBody<Op extends OperationId> = operations[Op] extends { requestBody?: infer R }
  ? ContentOf<NonNullable<R>>
  : never

/** União dos corpos JSON de sucesso (2xx) de uma operação. */
export type ResponseBody<Op extends OperationId> = OrVoid<
  {
    [S in keyof operations[Op]['responses'] & SuccessStatus]: ContentOf<operations[Op]['responses'][S]>
  }[keyof operations[Op]['responses'] & SuccessStatus]
>

/** Query parameters de uma operação. */
export type QueryParams<Op extends OperationId> = NonNullable<operations[Op]['parameters']['query']>

/** Path parameters de uma operação. */
export type PathParams<Op extends OperationId> = NonNullable<operations[Op]['parameters']['path']>

// =============================================================================
// Webhooks
// =============================================================================

/** Nome de evento de webhook/SSE documentado no contrato. */
export type WebhookEventName = keyof webhooks

/** Payload recebido para cada evento de webhook/SSE, indexado pelo nome do evento. */
export type WebhookPayloads = {
  [E in WebhookEventName]: webhooks[E] extends { post: { requestBody: infer R } } ? ContentOf<R> : never
}

/** Payload de um evento específico de webhook/SSE. */
export type WebhookPayload<E extends WebhookEventName = WebhookEventName> = WebhookPayloads[E]
