/**
 * UAZAPI SDK - WhatsApp API Client
 *
 * SDK TypeScript completo para a API uazapi v3 (contrato OpenAPI 3.0.2).
 * Cobre todas as 161 operações: administração, instâncias, proxy, perfil,
 * envio, mensagens, grupos, comunidades, canais, webhooks, SSE, envio em
 * massa, chats, contatos, CRM, etiquetas, chamadas, Chatwoot, Business e
 * respostas rápidas.
 *
 * @packageDocumentation
 *
 * @example Uso básico
 * ```typescript
 * import { UazapiClient } from '@eziocm/uazapi'
 *
 * const client = new UazapiClient({
 *   baseUrl: process.env.UAZAPI_URL!,
 *   adminToken: process.env.UAZAPI_ADMIN_TOKEN,
 * })
 *
 * await client.send.text('instance-token', {
 *   number: '5511999999999',
 *   text: 'Olá!',
 * })
 * ```
 */

// Main client
export { UazapiClient } from './uazapi-client'

// HTTP client & error
export { HttpClient, UazapiError } from './http-client'
export type { HttpMethod, RequestOptions, QueryValue } from './http-client'

// Config
export type { UazapiClientConfig, AuthType } from './types'

// Helpers de tipo sobre o contrato OpenAPI
export type {
  OperationId,
  RequestBody,
  ResponseBody,
  QueryParams,
  PathParams,
  OrVoid,
  WebhookEventName,
  WebhookPayloads,
  WebhookPayload,
} from './api-types'

// Aliases gerados: <Operacao>Request / Response / Query / Path + schemas
export type * from './generated/aliases'

// Tipos crus gerados pelo openapi-typescript
export type { paths, operations, components, webhooks } from './generated/openapi'

// Webhooks / SSE
export { WEBHOOK_EVENTS, isWebhookEvent } from './webhook-events'

// Module classes (para uso avançado / extensão)
export {
  AdminModule,
  InstanceModule,
  ProxyModule,
  ProfileModule,
  SendModule,
  MessageModule,
  GroupModule,
  NewsletterModule,
  WebhookModule,
  SseModule,
  parseEventStream,
  CampaignModule,
  ChatModule,
  ContactModule,
  LeadModule,
  LabelModule,
  CallModule,
  ChatwootModule,
  BusinessModule,
  QuickReplyModule,
} from './modules'
export type { SseEvent, SseSubscribeOptions, SseMessageFilter } from './modules'

// =============================================================================
// Factory Functions & Default Instance
// =============================================================================

import { UazapiClient } from './uazapi-client'
import type { UazapiClientConfig } from './types'

/**
 * Placeholder da Server URL usado quando nem `baseUrl` nem `UAZAPI_URL` são informados.
 * Substitua `[SERVER]` pelo subdomínio do seu servidor (ex.: `https://api.uazapi.com`).
 * Requisições feitas com o placeholder lançam `UazapiError`.
 */
export const DEFAULT_BASE_URL = 'https://[SERVER].uazapi.com'

const env = (key: string): string | undefined =>
  typeof process !== 'undefined' ? process.env?.[key] : undefined

/**
 * Cria uma nova instância do cliente UAZAPI.
 * Campos não informados caem para as variáveis de ambiente
 * `UAZAPI_URL`, `UAZAPI_ADMIN_TOKEN` e `OPENAI_API_KEY`.
 */
export function createUazapiClient(config?: Partial<UazapiClientConfig>): UazapiClient {
  return new UazapiClient({
    baseUrl: config?.baseUrl || env('UAZAPI_URL') || DEFAULT_BASE_URL,
    adminToken: config?.adminToken || env('UAZAPI_ADMIN_TOKEN') || '',
    openaiApiKey: config?.openaiApiKey || env('OPENAI_API_KEY') || '',
    timeout: config?.timeout ?? 30_000,
    headers: config?.headers,
  })
}

/**
 * Instância singleton do cliente UAZAPI.
 * Pré-configurada com variáveis de ambiente.
 */
export const uazapiClient = createUazapiClient()

// =============================================================================
// Legacy Compatibility Exports
// =============================================================================

/**
 * @deprecated Use `UazapiError` ao invés de `UAZAPIError`
 */
export { UazapiError as UAZAPIError } from './http-client'
