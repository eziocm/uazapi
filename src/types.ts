/**
 * UAZAPI SDK - Tipos de configuração do cliente
 *
 * Os tipos de requisição/resposta de cada endpoint são gerados a partir do
 * contrato OpenAPI em `src/generated/` (veja `npm run generate`).
 */

/** Opções de configuração do cliente UAZAPI */
export interface UazapiClientConfig {
  /** Server URL da API (ex: https://sua-instancia.uazapi.com). Prefixos de path são preservados. */
  baseUrl: string
  /** Token de administrador para operações admin (header: admintoken) */
  adminToken?: string
  /** Chave da OpenAI usada como padrão em `message.download({ transcribe: true })` */
  openaiApiKey?: string
  /** Timeout em ms para requisições (padrão: 30000). `0` desativa. */
  timeout?: number
  /** Headers adicionais para todas as requisições */
  headers?: Record<string, string>
}

/**
 * Tipo de autenticação por endpoint:
 * - `instance`: header `token` (token da instância)
 * - `admin`: header `admintoken`
 * - `none`: endpoint público
 */
export type AuthType = 'admin' | 'instance' | 'none'
