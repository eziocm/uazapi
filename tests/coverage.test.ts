import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { UazapiClient } from '../src/uazapi-client'
import { OPERATION_MAP } from './operation-map'

interface SpecParam {
  in: string
  name: string
}
interface SpecOp {
  operationId: string
  parameters?: SpecParam[]
  requestBody?: unknown
  security?: Record<string, unknown>[]
}

const spec = JSON.parse(readFileSync(resolve(__dirname, '../openapi/uazapi.json'), 'utf8')) as {
  security?: Record<string, unknown>[]
  paths: Record<string, Record<string, SpecOp> & { parameters?: SpecParam[] }>
}

const METHODS = ['get', 'post', 'put', 'patch', 'delete'] as const

const specOps = Object.entries(spec.paths).flatMap(([path, item]) =>
  METHODS.filter((m) => item[m]?.operationId).map((m) => {
    const op = item[m]
    const params = [...(item.parameters ?? []), ...(op.parameters ?? [])]
    const schemes = (op.security ?? spec.security ?? []).flatMap((s) => Object.keys(s))
    const auth = schemes.includes('admintoken') ? 'admin' : schemes.includes('token') ? 'instance' : 'none'
    return {
      id: op.operationId,
      verb: m.toUpperCase(),
      path,
      auth,
      pathParams: params.filter((p) => p.in === 'path').map((p) => p.name),
      queryParams: params.filter((p) => p.in === 'query').map((p) => p.name),
      hasBody: Boolean(op.requestBody),
    }
  })
)

const REST_OPS = specOps.filter((o) => o.id !== 'subscribeSSE')

describe('Cobertura do contrato OpenAPI', () => {
  it('o spec tem as 161 operações esperadas', () => {
    expect(specOps).toHaveLength(161)
  })

  it('toda operação do spec está mapeada para um método do SDK', () => {
    const missing = specOps.map((o) => o.id).filter((id) => !(id in OPERATION_MAP))
    expect(missing).toEqual([])
  })

  it('o mapa não contém operações inexistentes no spec', () => {
    const ids = new Set(specOps.map((o) => o.id))
    const extra = Object.keys(OPERATION_MAP).filter((id) => !ids.has(id))
    expect(extra).toEqual([])
  })

  it('todo método mapeado existe no cliente', () => {
    const client = new UazapiClient({ baseUrl: 'https://api.test', adminToken: 'adm' })
    const broken = Object.entries(OPERATION_MAP).filter(([, target]) => {
      const [mod, method] = target.split('.')
      const m = (client as unknown as Record<string, Record<string, unknown>>)[mod]
      return typeof m?.[method] !== 'function'
    })
    expect(broken).toEqual([])
  })
})

describe('Cada método faz a chamada HTTP descrita no spec', () => {
  const fetchMock = vi.fn()

  beforeEach(() => {
    fetchMock.mockReset()
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } })
    )
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it.each(REST_OPS.map((o) => [o.id, o] as const))('%s', async (_id, op) => {
    const client = new UazapiClient({ baseUrl: 'https://api.test/base', adminToken: 'adm-token' })
    const [mod, method] = OPERATION_MAP[op.id].split('.')
    const fn = (client as unknown as Record<string, Record<string, (...a: unknown[]) => Promise<unknown>>>)[mod][method]

    const args: unknown[] = []
    if (op.auth === 'instance') args.push('inst-token')
    for (const p of op.pathParams) args.push(`val/${p}`)
    const body = { probe: op.id }
    if (op.hasBody) args.push(body)
    const query = Object.fromEntries(op.queryParams.map((q) => [q, `q-${q}`]))
    if (op.queryParams.length) args.push(query)

    await fn.apply((client as unknown as Record<string, unknown>)[mod], args)

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    const u = new URL(url)

    let expectedPath = op.path
    for (const p of op.pathParams) expectedPath = expectedPath.replace(`{${p}}`, encodeURIComponent(`val/${p}`))
    expect(init.method).toBe(op.verb)
    expect(u.origin + u.pathname).toBe(`https://api.test/base${expectedPath}`)
    for (const q of op.queryParams) expect(u.searchParams.get(q)).toBe(`q-${q}`)

    const headers = init.headers as Record<string, string>
    if (op.auth === 'instance') {
      expect(headers.token).toBe('inst-token')
      expect(headers.admintoken).toBeUndefined()
    } else if (op.auth === 'admin') {
      expect(headers.admintoken).toBe('adm-token')
      expect(headers.token).toBeUndefined()
    } else {
      expect(headers.token).toBeUndefined()
      expect(headers.admintoken).toBeUndefined()
    }

    if (op.hasBody) expect(JSON.parse(init.body as string)).toEqual(body)
    else expect(init.body).toBeUndefined()
  })
})
