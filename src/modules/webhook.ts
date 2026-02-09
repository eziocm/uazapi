/**
 * UAZAPI SDK - Webhook Management Module
 *
 * Configuração e gerenciamento de webhooks para receber eventos
 * em tempo real: mensagens, status de conexão, QR code, chamadas.
 *
 * @module webhook
 */

import type { HttpClient } from '../http-client'
import type { SetWebhookRequest, GetWebhookResponse } from '../types'

export class WebhookModule {
  constructor(private readonly http: HttpClient) {}

  /** Configura a URL do webhook e os eventos a serem recebidos. */
  async set(instanceToken: string, data: SetWebhookRequest): Promise<void> {
    await this.http.post<void>(
      '/webhook',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Obtém a configuração atual do webhook. */
  async get(instanceToken: string): Promise<GetWebhookResponse> {
    return this.http.get<GetWebhookResponse>('/webhook', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Remove/desativa o webhook. */
  async remove(instanceToken: string): Promise<void> {
    await this.http.post<void>(
      '/webhook',
      { url: '' } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Configura webhook global (admin). */
  async setGlobal(data: SetWebhookRequest): Promise<void> {
    await this.http.post<void>(
      '/webhook',
      data as unknown as Record<string, unknown>,
      { authType: 'admin' }
    )
  }

  /** Obtém webhook global (admin). */
  async getGlobal(): Promise<GetWebhookResponse> {
    return this.http.get<GetWebhookResponse>('/webhook', {
      authType: 'admin',
    })
  }
}
