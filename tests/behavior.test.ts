import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { UazapiClient } from '../src/uazapi-client'
import { HttpClient, UazapiError } from '../src/http-client'
import { parseEventStream } from '../src/modules/sse'
import { isWebhookEvent, WEBHOOK_EVENTS } from '../src/webhook-events'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

const streamOf = (...chunks: string[]) =>
  new ReadableStream<Uint8Array>({
    start(c) {
      const enc = new TextEncoder()
      for (const ch of chunks) c.enqueue(enc.encode(ch))
      c.close()
    },
  })

let fetchMock: ReturnType<typeof vi.fn>
beforeEach(() => {
  fetchMock = vi.fn().mockImplementation(async () => json({ ok: true }))
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => vi.unstubAllGlobals())

const lastCall = () => {
  const [url, init] = fetchMock.mock.calls.at(-1) as [string, RequestInit]
  return { url: new URL(url), init, body: init.body ? JSON.parse(init.body as string) : undefined }
}

describe('HttpClient', () => {
  it('preserva prefixo de path no baseUrl e ignora barra final', () => {
    const http = new HttpClient({ baseUrl: 'https://proxy.test/uaz/' })
    expect(http.buildUrl('/send/text')).toBe('https://proxy.test/uaz/send/text')
  })

  it('serializa query: ignora undefined/null e junta arrays com vírgula', () => {
    const http = new HttpClient({ baseUrl: 'https://api.test' })
    const url = new URL(http.buildUrl('/x', { a: 1, b: undefined, c: null, d: ['x', 'y'], e: false }))
    expect([...url.searchParams.entries()]).toEqual([['a', '1'], ['d', 'x,y'], ['e', 'false']])
  })

  it('rejeita o placeholder https://[SERVER].uazapi.com com erro claro', async () => {
    const http = new HttpClient({ baseUrl: 'https://[SERVER].uazapi.com' })
    await expect(http.get('/status', { authType: 'none' })).rejects.toThrow(/Server URL não configurada/)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('exige token da instância e admin token', async () => {
    const http = new HttpClient({ baseUrl: 'https://api.test' })
    await expect(http.get('/x')).rejects.toThrow(/Token da instância/)
    await expect(http.get('/x', { authType: 'admin' })).rejects.toThrow(/Admin token/)
    await expect(http.get('/x', { authType: 'none' })).resolves.toEqual({ ok: true })
  })

  it('não envia Content-Type sem body', async () => {
    const http = new HttpClient({ baseUrl: 'https://api.test' })
    await http.get('/x', { authType: 'none' })
    expect((lastCall().init.headers as Record<string, string>)['Content-Type']).toBeUndefined()
  })

  it('converte erro HTTP em UazapiError com corpo e mensagem da API', async () => {
    fetchMock.mockResolvedValueOnce(json({ error: 'Instance not found' }, 404))
    const http = new HttpClient({ baseUrl: 'https://api.test' })
    const err = (await http.get('/instance/status', { instanceToken: 't' }).catch((e: unknown) => e)) as UazapiError
    expect(err).toBeInstanceOf(UazapiError)
    expect(err.statusCode).toBe(404)
    expect(err.response).toEqual({ error: 'Instance not found' })
    expect(err.message).toContain('Instance not found')
    expect(err.path).toBe('/instance/status')
  })

  it('mantém corpo de erro em texto quando não é JSON', async () => {
    fetchMock.mockResolvedValueOnce(new Response('bad gateway', { status: 502 }))
    const http = new HttpClient({ baseUrl: 'https://api.test' })
    const err = (await http.get('/x', { authType: 'none' }).catch((e: unknown) => e)) as UazapiError
    expect(err.response).toBe('bad gateway')
  })

  it('retorna undefined em 204', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }))
    const http = new HttpClient({ baseUrl: 'https://api.test' })
    await expect(http.delete('/x', undefined, { authType: 'none' })).resolves.toBeUndefined()
  })

  it('converte timeout em UazapiError', async () => {
    fetchMock.mockImplementationOnce(
      (_u: string, init: RequestInit) =>
        new Promise((_, rej) => init.signal!.addEventListener('abort', () => rej(init.signal!.reason)))
    )
    const http = new HttpClient({ baseUrl: 'https://api.test', timeout: 10 })
    await expect(http.get('/x', { authType: 'none' })).rejects.toThrow(/timeout after 10ms/)
  })

  it('respeita AbortSignal do chamador', async () => {
    fetchMock.mockImplementationOnce(
      (_u: string, init: RequestInit) =>
        new Promise((_, rej) => init.signal!.addEventListener('abort', () => rej(init.signal!.reason)))
    )
    const http = new HttpClient({ baseUrl: 'https://api.test' })
    const ctrl = new AbortController()
    const p = http.get('/x', { authType: 'none', signal: ctrl.signal })
    ctrl.abort()
    await expect(p).rejects.toThrow(/aborted/)
  })
})

describe('Atalhos dos módulos', () => {
  const client = new UazapiClient({ baseUrl: 'https://api.test', openaiApiKey: 'sk-cfg' })

  it('send.image/ptt/document definem o type em /send/media', async () => {
    await client.send.image('t', { number: '55', file: 'https://x/img.png' })
    expect(lastCall().url.pathname).toBe('/send/media')
    expect(lastCall().body).toEqual({ number: '55', file: 'https://x/img.png', type: 'image' })
    await client.send.ptt('t', { number: '55', file: 'f' })
    expect(lastCall().body.type).toBe('ptt')
    await client.send.document('t', { number: '55', file: 'f', docName: 'a.pdf' })
    expect(lastCall().body.type).toBe('document')
  })

  it('send.poll/buttons/list definem o type em /send/menu', async () => {
    await client.send.poll('t', { number: '55', text: 'Q?', choices: ['a', 'b'] })
    expect(lastCall().url.pathname).toBe('/send/menu')
    expect(lastCall().body.type).toBe('poll')
    await client.send.buttons('t', { number: '55', text: 'x', choices: ['a'] })
    expect(lastCall().body.type).toBe('button')
    await client.send.list('t', { number: '55', text: 'x', choices: ['a'] })
    expect(lastCall().body.type).toBe('list')
  })

  it('group.addParticipants usa updateParticipants com action add', async () => {
    await client.group.addParticipants('t', '123@g.us', ['5511'])
    expect(lastCall().url.pathname).toBe('/group/updateParticipants')
    expect(lastCall().body).toEqual({ groupjid: '123@g.us', action: 'add', participants: ['5511'] })
  })

  it('chat.unarchive / chat.unpin / contact.unblock enviam false', async () => {
    await client.chat.unarchive('t', '55')
    expect(lastCall().body).toEqual({ number: '55', archive: false })
    await client.chat.unpin('t', '55')
    expect(lastCall().body).toEqual({ number: '55', pin: false })
    await client.contact.unblock('t', '55')
    expect(lastCall().url.pathname).toBe('/chat/block')
    expect(lastCall().body).toEqual({ number: '55', block: false })
  })

  it('campaign.stop/continue/reschedule usam /sender/edit', async () => {
    await client.campaign.stop('t', 'f1')
    expect(lastCall().url.pathname).toBe('/sender/edit')
    expect(lastCall().body).toEqual({ folder_id: 'f1', action: 'stop' })
    await client.campaign.continue('t', 'f1')
    expect(lastCall().body.action).toBe('continue')
    await client.campaign.reschedule('t', 'f1', 1735689600000)
    expect(lastCall().body).toEqual({ folder_id: 'f1', action: 'reschedule', scheduled_for: 1735689600000 })
  })

  it('message.transcribe injeta o openaiApiKey configurado', async () => {
    await client.message.transcribe('t', { id: 'MSG' })
    expect(lastCall().url.pathname).toBe('/message/download')
    expect(lastCall().body).toEqual({ id: 'MSG', transcribe: true, openai_apikey: 'sk-cfg' })
  })

  it('message.download não sobrescreve openai_apikey explícito nem injeta sem transcribe', async () => {
    await client.message.download('t', { id: 'M', transcribe: true, openai_apikey: 'sk-own' })
    expect(lastCall().body.openai_apikey).toBe('sk-own')
    await client.message.download('t', { id: 'M' })
    expect(lastCall().body.openai_apikey).toBeUndefined()
  })
})

describe('SSE', () => {
  it('sse.url monta a URL com token, events e excludeMessages', () => {
    const client = new UazapiClient({ baseUrl: 'https://api.test' })
    const url = new URL(client.sse.url('tok', { events: ['messages', 'chats'], excludeMessages: ['wasSentByApi'] }))
    expect(url.pathname).toBe('/sse')
    expect(url.searchParams.get('token')).toBe('tok')
    expect(url.searchParams.get('events')).toBe('messages,chats')
    expect(url.searchParams.get('excludeMessages')).toBe('wasSentByApi')
  })

  it('parseEventStream lida com chunks quebrados, CRLF, comentários e multi-linha', async () => {
    const stream = streamOf(
      ': keep-alive\n\n',
      'event: messages\nid: 1\ndata: {"EventType":"mess',
      'ages"}\r',
      '\n\r\n',
      'data: linha1\ndata: linha2\n\n',
      'data: {"EventType":"chats"}'
    )
    const out = []
    for await (const e of parseEventStream(stream)) out.push(e)
    expect(out).toEqual([
      { event: 'messages', id: '1', raw: '{"EventType":"messages"}', data: { EventType: 'messages' } },
      { event: undefined, id: '1', raw: 'linha1\nlinha2', data: undefined },
      { event: undefined, id: '1', raw: '{"EventType":"chats"}', data: { EventType: 'chats' } },
    ])
  })

  it('sse.subscribe faz GET /sse sem header de token e itera eventos', async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(streamOf('data: {"EventType":"messages","message":{"id":"x"}}\n\n'), {
        status: 200,
        headers: { 'content-type': 'text/event-stream' },
      })
    )
    const client = new UazapiClient({ baseUrl: 'https://api.test' })
    const events = []
    for await (const e of client.sse.subscribe('tok', { events: ['messages'] })) events.push(e)
    const { url, init } = lastCall()
    expect(url.pathname).toBe('/sse')
    expect(url.searchParams.get('token')).toBe('tok')
    expect((init.headers as Record<string, string>).token).toBeUndefined()
    expect((init.headers as Record<string, string>).Accept).toBe('text/event-stream')
    expect(events).toHaveLength(1)
    expect(events[0].data?.EventType).toBe('messages')
  })
})

describe('Webhooks', () => {
  it('WEBHOOK_EVENTS lista os 14 eventos do contrato', () => {
    expect(WEBHOOK_EVENTS).toHaveLength(14)
  })

  it('isWebhookEvent estreita pelo EventType', () => {
    const payload: unknown = { EventType: 'messages', owner: 'o', token: 't', BaseUrl: 'b' }
    expect(isWebhookEvent(payload, 'messages')).toBe(true)
    expect(isWebhookEvent(payload, 'chats')).toBe(false)
    expect(isWebhookEvent(null, 'messages')).toBe(false)
  })
})
