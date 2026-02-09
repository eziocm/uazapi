/**
 * UAZAPI SDK - Chatwoot Module
 *
 * Integração com Chatwoot: configuração e gerenciamento.
 *
 * @module chatwoot
 */

import type { HttpClient } from '../http-client'
import type { ChatwootConfig, UpdateChatwootConfigRequest } from '../types'

export class ChatwootModule {
  constructor(private readonly http: HttpClient) {}

  /** Obtém a configuração Chatwoot. GET /chatwoot/config */
  async getConfig(instanceToken: string): Promise<ChatwootConfig> {
    return this.http.get<ChatwootConfig>('/chatwoot/config', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Atualiza a configuração Chatwoot. PUT /chatwoot/config */
  async updateConfig(instanceToken: string, data: UpdateChatwootConfigRequest): Promise<void> {
    await this.http.put<void>(
      '/chatwoot/config',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
