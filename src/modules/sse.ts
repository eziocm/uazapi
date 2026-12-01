/**
 * UAZAPI SDK - SSE Module
 *
 * Recebimento de eventos em tempo real via Server-Sent Events (`GET /sse`).
 * Alternativa ao webhook para processos que mantêm conexão aberta.
 *
 * @module sse
 */

import type { HttpClient } from '../http-client'
import type { SubscribeSSEQuery } from '../generated/aliases'
import type { WebhookEventName, WebhookPayloads } from '../api-types'

/** Filtro de mensagens aceito por `excludeMessages` (os mesmos do webhook). */
export type SseMessageFilter =
  | 'wasSentByApi'
  | 'wasNotSentByApi'
  | 'fromMeYes'
  | 'fromMeNo'
  | 'isGroupYes'
  | 'isGroupNo'

/** Opções de assinatura do stream SSE. */
export interface SseSubscribeOptions<E extends WebhookEventName = WebhookEventName> {
  /** Eventos desejados (ex.: `['messages', 'chats']`). */
  events: readonly E[]
  /** Filtros de mensagens a excluir. */
  excludeMessages?: readonly (SseMessageFilter | (string & {}))[]
  /** Sinal para encerrar o stream. */
  signal?: AbortSignal
}

/** Evento recebido pelo stream SSE. */
export interface SseEvent<E extends WebhookEventName = WebhookEventName> {
  /** Campo `event:` do SSE, quando enviado pelo servidor. */
  event?: string
  /** Campo `id:` do SSE, quando enviado pelo servidor. */
  id?: string
  /** Conteúdo bruto de `data:`. */
  raw: string
  /** `data` parseado como JSON (ou `undefined` se não for JSON). */
  data: WebhookPayloads[E] | undefined
}

export class SseModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Monta a URL do stream SSE, pronta para `new EventSource(url)`.
   *
   * O token da instância vai na query string, conforme o contrato da API.
   * Não exponha essa URL em logs nem em código de frontend público.
   *
   * `GET /sse`
   * @see https://docs.uazapi.com/reference/subscribeSSE.md
   */
  url<E extends WebhookEventName>(instanceToken: string, options: Omit<SseSubscribeOptions<E>, 'signal'>): string {
    const query: SubscribeSSEQuery = {
      token: instanceToken,
      events: options.events.join(','),
      excludeMessages: options.excludeMessages?.length ? options.excludeMessages.join(',') : undefined,
    }
    return this.http.buildUrl('/sse', query)
  }

  /**
   * Abre o stream SSE e itera sobre os eventos conforme chegam.
   *
   * @example
   * ```typescript
   * const controller = new AbortController()
   * for await (const evt of client.sse.subscribe(token, {
   *   events: ['messages'],
   *   excludeMessages: ['wasSentByApi'],
   *   signal: controller.signal,
   * })) {
   *   console.log(evt.data?.message)
   * }
   * ```
   *
   * `GET /sse` · **Auth:** `token` (query)
   * @see https://docs.uazapi.com/reference/subscribeSSE.md
   */
  async *subscribe<E extends WebhookEventName>(
    instanceToken: string,
    options: SseSubscribeOptions<E>
  ): AsyncGenerator<SseEvent<E>, void, undefined> {
    const response = await this.http.raw('GET', '/sse', undefined, {
      authType: 'none',
      params: {
        token: instanceToken,
        events: options.events.join(','),
        excludeMessages: options.excludeMessages?.length ? options.excludeMessages.join(',') : undefined,
      } satisfies SubscribeSSEQuery,
      headers: { Accept: 'text/event-stream' },
      signal: options.signal,
      timeout: 0,
    })

    if (!response.body) return
    yield* parseEventStream<E>(response.body)
  }
}

/**
 * Faz o parse de um `ReadableStream` em formato `text/event-stream`.
 * Exportado para quem já tem o stream (ex.: proxy próprio).
 */
export async function* parseEventStream<E extends WebhookEventName = WebhookEventName>(
  body: ReadableStream<Uint8Array>
): AsyncGenerator<SseEvent<E>, void, undefined> {
  const reader = body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let dataLines: string[] = []
  let event: string | undefined
  let id: string | undefined

  const flush = (): SseEvent<E> | undefined => {
    if (dataLines.length === 0) {
      event = undefined
      return undefined
    }
    const raw = dataLines.join('\n')
    let data: WebhookPayloads[E] | undefined
    try {
      data = JSON.parse(raw) as WebhookPayloads[E]
    } catch {
      data = undefined
    }
    const out: SseEvent<E> = { event, id, raw, data }
    dataLines = []
    event = undefined
    return out
  }

  const handleLine = (line: string): SseEvent<E> | undefined => {
    if (line === '') return flush()
    if (line.startsWith(':')) return undefined
    const idx = line.indexOf(':')
    const field = idx === -1 ? line : line.slice(0, idx)
    let value = idx === -1 ? '' : line.slice(idx + 1)
    if (value.startsWith(' ')) value = value.slice(1)
    if (field === 'data') dataLines.push(value)
    else if (field === 'event') event = value
    else if (field === 'id') id = value
    return undefined
  }

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      let nl: number
      while ((nl = buffer.search(/\r\n|\r|\n/)) !== -1) {
        // '\r' no fim do chunk pode ser a primeira metade de um '\r\n'
        if (buffer[nl] === '\r' && nl === buffer.length - 1) break
        const line = buffer.slice(0, nl)
        buffer = buffer.slice(nl + (buffer[nl] === '\r' && buffer[nl + 1] === '\n' ? 2 : 1))
        const evt = handleLine(line)
        if (evt) yield evt
      }
    }
    buffer += decoder.decode()
    if (buffer) {
      const evt = handleLine(buffer)
      if (evt) yield evt
    }
    const last = flush()
    if (last) yield last
  } finally {
    reader.releaseLock()
  }
}
