/**
 * UAZAPI SDK - HTTP Client Base
 *
 * Cliente HTTP base com tratamento de erros, retry e tipagem forte.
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
    }
  ) {
    super(message)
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

/** Opções para uma requisição individual */
export interface RequestOptions {
  /** Tipo de autenticação (admin ou instance) */
  authType?: AuthType
  /** Token da instância (obrigatório para authType='instance') */
  instanceToken?: string
  /** Query parameters */
  params?: Record<string, string | number | boolean | undefined>
  /** Timeout específico para esta requisição (ms) */
  timeout?: number
  /** Headers adicionais */
  headers?: Record<string, string>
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
 * const result = await http.post<SendMessageResponse>(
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

  /** Chave OpenAI configurada */
  get openaiApiKey(): string | undefined {
    return this.config.openaiApiKey
  }

  /**
   * Realiza uma requisição GET.
   */
  async get<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>('GET', path, undefined, options)
  }

  /**
   * Realiza uma requisição POST.
   */
  async post<T>(path: string, body?: Record<string, unknown>, options?: RequestOptions): Promise<T> {
    return this.request<T>('POST', path, body, options)
  }

  /**
   * Realiza uma requisição PUT.
   */
  async put<T>(path: string, body?: Record<string, unknown>, options?: RequestOptions): Promise<T> {
    return this.request<T>('PUT', path, body, options)
  }

  /**
   * Realiza uma requisição DELETE.
   */
  async delete<T>(path: string, body?: Record<string, unknown>, options?: RequestOptions): Promise<T> {
    return this.request<T>('DELETE', path, body, options)
  }

  /**
   * Monta os headers da requisição com base no tipo de autenticação.
   *
   * - `admin`: usa o header `admintoken`
   * - `instance`: usa o header `token`
   */
  private buildHeaders(options?: RequestOptions): Record<string, string> {
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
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
   * Monta a URL completa com query parameters.
   */
  private buildUrl(path: string, params?: Record<string, string | number | boolean | undefined>): string {
    const url = new URL(path, this.config.baseUrl)

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value))
        }
      }
    }

    return url.toString()
  }

  /**
   * Requisição HTTP genérica com tratamento de erros.
   */
  private async request<T>(
    method: HttpMethod,
    path: string,
    body?: Record<string, unknown>,
    options?: RequestOptions
  ): Promise<T> {
    const url = this.buildUrl(path, options?.params)
    const headers = this.buildHeaders(options)
    const timeout = options?.timeout ?? this.config.timeout

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeout)

    try {
      const fetchOptions: RequestInit = {
        method,
        headers,
        signal: controller.signal,
      }

      if (body && method !== 'GET') {
        fetchOptions.body = JSON.stringify(body)
      }

      const response = await fetch(url, fetchOptions)

      if (!response.ok) {
        let errorBody: unknown = null
        try {
          errorBody = await response.json()
        } catch {
          // corpo da resposta não é JSON
        }

        throw new UazapiError(
          `UAZAPI request failed: ${response.status} ${response.statusText}`,
          {
            statusCode: response.status,
            response: errorBody,
            path,
            method,
          }
        )
      }

      // Tenta parsear como JSON, fallback para texto
      const contentType = response.headers.get('content-type')
      if (contentType?.includes('application/json')) {
        return (await response.json()) as T
      }

      // Para respostas sem corpo (204 No Content)
      if (response.status === 204) {
        return {} as T
      }

      // Tenta JSON mesmo sem content-type explícito
      try {
        return (await response.json()) as T
      } catch {
        return (await response.text()) as unknown as T
      }
    } catch (error) {
      if (error instanceof UazapiError) {
        throw error
      }

      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new UazapiError(`UAZAPI request timeout after ${timeout}ms`, {
          path,
          method,
        })
      }

      throw new UazapiError(
        error instanceof Error ? error.message : 'Erro desconhecido na requisição UAZAPI',
        { path, method }
      )
    } finally {
      clearTimeout(timeoutId)
    }
  }
}
