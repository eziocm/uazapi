/**
 * UAZAPI SDK - Campaign/Sender Module
 *
 * Gerenciamento de campanhas de envio em massa.
 * v2: prefixo mudou de /campaign/* para /sender/*
 *
 * @module campaign
 */

import type { HttpClient } from '../http-client'
import type {
  CreateCampaignRequest,
  CreateAdvancedCampaignRequest,
  CampaignActionRequest,
  CampaignData,
  CampaignMessage,
  SenderRequest,
  SenderActionRequest,
} from '../types'

export class CampaignModule {
  constructor(private readonly http: HttpClient) {}

  /** Cria uma nova campanha. v2: POST /sender/create */
  async create(
    instanceToken: string,
    data: CreateCampaignRequest | SenderRequest
  ): Promise<CampaignData> {
    return this.http.post<CampaignData>(
      '/sender/create',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Cria uma campanha avançada. v2: POST /sender/create */
  async createAdvanced(
    instanceToken: string,
    data: CreateAdvancedCampaignRequest | SenderRequest
  ): Promise<CampaignData> {
    return this.http.post<CampaignData>(
      '/sender/create',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Edita uma campanha existente. v2: POST /sender/edit */
  async edit(instanceToken: string, data: SenderRequest): Promise<CampaignData> {
    return this.http.post<CampaignData>(
      '/sender/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Pausa uma campanha em execução. v2: POST /sender/pause */
  async pause(instanceToken: string, data: CampaignActionRequest | SenderActionRequest): Promise<void> {
    await this.http.post<void>(
      '/sender/pause',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Retoma uma campanha pausada. v2: POST /sender/continue */
  async continue(instanceToken: string, data: CampaignActionRequest | SenderActionRequest): Promise<void> {
    await this.http.post<void>(
      '/sender/continue',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Interrompe definitivamente uma campanha. v2: POST /sender/stop */
  async stop(instanceToken: string, data: CampaignActionRequest | SenderActionRequest): Promise<void> {
    await this.http.post<void>(
      '/sender/stop',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Lista todas as campanhas. v2: GET /sender/list */
  async list(instanceToken: string): Promise<CampaignData[]> {
    return this.http.get<CampaignData[]>('/sender/list', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Visualiza as mensagens de uma campanha. v2: GET /sender/messages */
  async getMessages(instanceToken: string, campaignId: string): Promise<CampaignMessage[]> {
    return this.http.get<CampaignMessage[]>('/sender/messages', {
      authType: 'instance',
      instanceToken,
      params: { campaignId },
    })
  }

  /** Limpa mensagens antigas já enviadas. v2: POST /sender/clear */
  async clearOldMessages(instanceToken: string): Promise<void> {
    await this.http.post<void>('/sender/clear', undefined, {
      authType: 'instance',
      instanceToken,
    })
  }
}
