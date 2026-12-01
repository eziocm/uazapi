/**
 * UAZAPI SDK - Webhook Module
 *
 * Webhook da instância e webhook global (admin), incluindo diagnóstico de falhas.
 *
 * @module webhook
 */

import type { HttpClient } from '../http-client'
import type {
  GetWebhookResponse,
  UpdateWebhookRequest,
  UpdateWebhookResponse,
  GetWebhookErrorsResponse,
  GetGlobalWebhookResponse,
  UpdateGlobalWebhookRequest,
  UpdateGlobalWebhookResponse,
  GetGlobalWebhookErrorsResponse,
} from '../generated/aliases'

export class WebhookModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Ver Webhook da Instância.
   *
   * Retorna a configuração atual do webhook da instância, incluindo: - URL configurada - Eventos ativos - Filtros aplicados - Configurações adicionais - Saúde da entrega (`health`)
   *
   * `GET /webhook` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getWebhook.md
   */
  async get(instanceToken: string): Promise<GetWebhookResponse> {
    return this.http.get<GetWebhookResponse>('/webhook', { authType: 'instance', instanceToken })
  }

  /**
   * Configurar Webhook da Instância.
   *
   * Gerencia a configuração de webhooks para receber eventos em tempo real da instância. Permite gerenciar múltiplos webhooks por instância através do campo ID e action.
   *
   * `POST /webhook` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateWebhook.md
   */
  async set(instanceToken: string, data: UpdateWebhookRequest): Promise<UpdateWebhookResponse> {
    return this.http.post<UpdateWebhookResponse>('/webhook', data, { authType: 'instance', instanceToken })
  }

  /**
   * Ver as falhas do webhook local.
   *
   * Retorna as falhas de entrega das últimas 24 horas dos webhooks locais da instância autenticada, da mais nova para a mais velha: até 100 mensagens e até 20 falhas dos outros eventos.
   *
   * `GET /webhook/errors` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getWebhookErrors.md
   */
  async getErrors(instanceToken: string): Promise<GetWebhookErrorsResponse> {
    return this.http.get<GetWebhookErrorsResponse>('/webhook/errors', { authType: 'instance', instanceToken })
  }

  /**
   * Ver Webhook Global.
   *
   * Retorna a configuração atual do webhook global, incluindo: - URL configurada - Eventos ativos - Filtros aplicados - Configurações adicionais - Saúde da entrega (`health`)
   *
   * `GET /globalwebhook` · **Auth:** `admintoken`
   * @see https://docs.uazapi.com/reference/getGlobalWebhook.md
   */
  async getGlobal(): Promise<GetGlobalWebhookResponse> {
    return this.http.get<GetGlobalWebhookResponse>('/globalwebhook', { authType: 'admin' })
  }

  /**
   * Configurar Webhook Global.
   *
   * Configura um webhook global que receberá eventos de todas as instâncias.
   *
   * `POST /globalwebhook` · **Auth:** `admintoken`
   * @see https://docs.uazapi.com/reference/updateGlobalWebhook.md
   */
  async setGlobal(data: UpdateGlobalWebhookRequest): Promise<UpdateGlobalWebhookResponse> {
    return this.http.post<UpdateGlobalWebhookResponse>('/globalwebhook', data, { authType: 'admin' })
  }

  /**
   * Ver as falhas do webhook global.
   *
   * Retorna as falhas de entrega das últimas 24 horas do webhook global, da mais nova para a mais velha: até 100 mensagens e até 20 falhas dos outros eventos.
   *
   * `GET /globalwebhook/errors` · **Auth:** `admintoken`
   * @see https://docs.uazapi.com/reference/getGlobalWebhookErrors.md
   */
  async getGlobalErrors(): Promise<GetGlobalWebhookErrorsResponse> {
    return this.http.get<GetGlobalWebhookErrorsResponse>('/globalwebhook/errors', { authType: 'admin' })
  }
}
