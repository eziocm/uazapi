/**
 * UAZAPI SDK - HTTP Client Base
 *
 * Cliente HTTP base com tratamento de erros, timeout e autenticação.
 * Todas as requisições à API UAZAPI passam por este módulo.
 */

import type { UazapiClientConfig, AuthType } from './types'

// =============================================================================
// Error Class
// =============================================================================

/**
 * Erro customizado para a API UAZAPI.
 * Contém status HTTP, corpo da resposta e path da requisição.
 */
export class UazapiError extends Error {
  public readonly statusCode?: number
  public readonly response?: unknown
  public readonly path?: string
  public readonly method?: string

  constructor(
    message: string,
    options?: {
      statusCode?: number
      response?: unknown
      path?: string
      method?: string
      cause?: unknown
    }
  ) {
    super(message, options?.cause !== undefined ? { cause: options.cause } : undefined)
    this.name = 'UazapiError'
    this.statusCode = options?.statusCode
    this.response = options?.response
    this.path = options?.path
    this.method = options?.method
  }
}

// =============================================================================
// HTTP Client
// =============================================================================

/** Métodos HTTP suportados */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/** Valor aceito em query string. Arrays viram valores separados por vírgula. */
export type QueryValue = string | number | boolean | readonly (string | number | boolean)[] | null | undefined

/** Opções para uma requisição individual */
export interface RequestOptions {
  /**
   * Tipo de autenticação:
   * - `instance` (padrão): header `token`
   * - `admin`: header `admintoken`
   * - `none`: nenhum header de autenticação
   */
  authType?: AuthType
  /** Token da instância (obrigatório para authType='instance') */
  instanceToken?: string
  /** Query parameters (`undefined`/`null` são ignorados) */
  params?: object
  /** Timeout específico para esta requisição (ms). `0` desativa o timeout. */
  timeout?: number
  /** Headers adicionais */
  headers?: Record<string, string>
  /** Sinal para cancelar a requisição */
  signal?: AbortSignal
}

/**
 * Cliente HTTP base para a API UAZAPI.
 *
 * @example
 * ```typescript
 * const http = new HttpClient({
 *   baseUrl: 'https://sua-instancia.uazapi.com',
 *   adminToken: 'seu-admin-token',
 * })
 *
 * const result = await http.post(
 *   '/send/text',
 *   { number: '5511999999999', text: 'Olá!' },
 *   { authType: 'instance', instanceToken: 'token-da-instancia' }
 * )
 * ```
 */
export class HttpClient {
  private readonly config: Required<Pick<UazapiClientConfig, 'baseUrl' | 'timeout'>> &
    Omit<UazapiClientConfig, 'baseUrl' | 'timeout'>

  constructor(config: UazapiClientConfig) {
    this.config = {
      ...config,
      timeout: config.timeout ?? 30_000,
    }
  }

  /** URL base configurada */
  get baseUrl(): string {
    return this.config.baseUrl
  }

  /** Token de administrador configurado */
  get adminToken(): string | undefined {
    return this.config.adminToken
  }

  /** Chave OpenAI configurada (usada como padrão na transcrição de áudios) */
  get openaiApiKey(): string | undefined {
    return this.config.openaiApiKey
  }

  /** Realiza uma requisição GET. */
  async get<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>('GET', path, undefined, options)
  }

  /** Realiza uma requisição POST. */
  async post<T = unknown>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>('POST', path, body, options)
  }

  /** Realiza uma requisição PUT. */
  async put<T = unknown>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>('PUT', path, body, options)
  }

  /** Realiza uma requisição PATCH. */
  async patch<T = unknown>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>('PATCH', path, body, options)
  }

  /** Realiza uma requisição DELETE. */
  async delete<T = unknown>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>('DELETE', path, body, options)
  }

  /**
   * Monta a URL completa com query parameters.
   *
   * Preserva qualquer prefixo de path presente em `baseUrl`
   * (ex.: `https://proxy.example/uazapi` + `/send/text`).
   */
  buildUrl(path: string, params?: object): string {
    if (this.config.baseUrl.includes('[SERVER]')) {
      throw new UazapiError(
        'Server URL não configurada. Informe baseUrl (ex.: https://api.uazapi.com) ou defina UAZAPI_URL.'
      )
    }
    const base = this.config.baseUrl.replace(/\/+$/, '')
    const url = new URL(base + (path.startsWith('/') ? path : `/${path}`))

    if (params) {
      for (const [key, value] of Object.entries(params as Record<string, QueryValue>)) {
        if (value === undefined || value === null) continue
        url.searchParams.set(key, Array.isArray(value) ? value.join(',') : String(value))
      }
    }

    return url.toString()
  }

  /**
   * Executa a requisição e devolve o `Response` bruto (sem parse),
   * já validado (status 2xx). Útil para streams como SSE.
   */
  async raw(method: HttpMethod, path: string, body?: unknown, options?: RequestOptions): Promise<Response> {
    const url = this.buildUrl(path, options?.params)
    const headers = this.buildHeaders(options, body !== undefined)
    const timeout = options?.timeout ?? this.config.timeout

    const signals: AbortSignal[] = []
    if (options?.signal) signals.push(options.signal)
    if (timeout > 0) signals.push(AbortSignal.timeout(timeout))
    const signal = signals.length > 1 ? anySignal(signals) : signals[0]

    let response: Response
    try {
      response = await fetch(url, {
        method,
        headers,
        signal,
        body: body !== undefined && method !== 'GET' ? JSON.stringify(body) : undefined,
      })
    } catch (error) {
      if (isAbortError(error)) {
        const timedOut = !options?.signal?.aborted
        throw new UazapiError(
          timedOut ? `UAZAPI request timeout after ${timeout}ms` : 'UAZAPI request aborted',
          { path, method, cause: error }
        )
      }
      throw new UazapiError(
        error instanceof Error ? error.message : 'Erro desconhecido na requisição UAZAPI',
        { path, method, cause: error }
      )
    }

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      let errorBody: unknown = text || null
      try {
        errorBody = text ? JSON.parse(text) : null
      } catch {
        // corpo não é JSON — mantém o texto
      }

      const apiMessage =
        errorBody && typeof errorBody === 'object'
          ? ((errorBody as Record<string, unknown>).error ?? (errorBody as Record<string, unknown>).message)
          : undefined

      throw new UazapiError(
        `UAZAPI request failed: ${response.status} ${response.statusText}` +
          (typeof apiMessage === 'string' && apiMessage ? ` - ${apiMessage}` : ''),
        { statusCode: response.status, response: errorBody, path, method }
      )
    }

    return response
  }

  /**
   * Monta os headers da requisição com base no tipo de autenticação.
   */
  private buildHeaders(options: RequestOptions | undefined, hasBody: boolean): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...(hasBody ? { 'Content-Type': 'application/json' } : {}),
      ...this.config.headers,
      ...options?.headers,
    }

    const authType = options?.authType ?? 'instance'

    if (authType === 'admin') {
      const adminToken = this.config.adminToken
      if (!adminToken) {
        throw new UazapiError('Admin token não configurado. Configure adminToken no UazapiClientConfig.')
      }
      headers['admintoken'] = adminToken
    } else if (authType === 'instance') {
      const instanceToken = options?.instanceToken
      if (!instanceToken) {
        throw new UazapiError(
          'Token da instância não fornecido. Passe instanceToken nas opções da requisição.'
        )
      }
      headers['token'] = instanceToken
    }

    return headers
  }

  /**
   * Requisição HTTP genérica com parse da resposta.
   */
  private async request<T>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    const response = await this.raw(method, path, body, options)

    if (response.status === 204) {
      return undefined as T
    }

    const text = await response.text()
    if (!text) {
      return undefined as T
    }

    try {
      return JSON.parse(text) as T
    } catch {
      return text as unknown as T
    }
  }
}

// =============================================================================
// Helpers
// =============================================================================

function isAbortError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    ((error as { name: string }).name === 'AbortError' || (error as { name: string }).name === 'TimeoutError')
  )
}

/** Combina vários AbortSignals (fallback para runtimes sem AbortSignal.any). */
function anySignal(signals: AbortSignal[]): AbortSignal {
  const native = (AbortSignal as unknown as { any?: (s: AbortSignal[]) => AbortSignal }).any
  if (native) return native(signals)

  const controller = new AbortController()
  for (const s of signals) {
    if (s.aborted) {
      controller.abort(s.reason)
      break
    }
    s.addEventListener('abort', () => controller.abort(s.reason), { once: true })
  }
  return controller.signal
}
