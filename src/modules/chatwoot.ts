/**
 * UAZAPI SDK - Chatwoot Module
 *
 * Integração Chatwoot.
 *
 * @module chatwoot
 */

import type { HttpClient } from '../http-client'
import type {
  GetChatwootConfigResponse,
  UpdateChatwootConfigRequest,
  UpdateChatwootConfigResponse,
} from '../generated/aliases'

export class ChatwootModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Obter configuração do Chatwoot.
   *
   * Retorna a configuração atual da integração com Chatwoot para a instância.
   *
   * `GET /chatwoot/config` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getChatwootConfig.md
   */
  async getConfig(instanceToken: string): Promise<GetChatwootConfigResponse> {
    return this.http.get<GetChatwootConfigResponse>('/chatwoot/config', { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar configuração do Chatwoot.
   *
   * Atualiza a configuração da integração com Chatwoot para a instância.
   *
   * `PUT /chatwoot/config` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateChatwootConfig.md
   */
  async updateConfig(instanceToken: string, data: UpdateChatwootConfigRequest): Promise<UpdateChatwootConfigResponse> {
    return this.http.put<UpdateChatwootConfigResponse>('/chatwoot/config', data, { authType: 'instance', instanceToken })
  }
}
