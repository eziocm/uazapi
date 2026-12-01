/**
 * UAZAPI SDK - Campaign Module
 *
 * Envio em massa (sender): campanhas simples e avançadas, controle, listagem e métricas.
 *
 * @module campaign
 */

import type { HttpClient } from '../http-client'
import type {
  SendSimpleCampaignRequest,
  SendSimpleCampaignResponse,
  SendAdvancedCampaignRequest,
  SendAdvancedCampaignResponse,
  EditCampaignRequest,
  EditCampaignResponse,
  ClearDoneCampaignsRequest,
  ClearDoneCampaignsResponse,
  ClearAllCampaignsResponse,
  ListCampaignFoldersQuery,
  ListCampaignFoldersResponse,
  ListCampaignMessagesRequest,
  ListCampaignMessagesResponse,
  GetCampaignStatsResponse,
} from '../generated/aliases'

export class CampaignModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Criar nova campanha (Simples)
   *
   * Cria uma campanha para enviar a mesma mensagem a vários destinatários com intervalo controlado. Acompanhe a execução em `GET /sender/stats`.
   *
   * `POST /sender/simple` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendSimpleCampaign.md
   */
  async create(instanceToken: string, data: SendSimpleCampaignRequest): Promise<SendSimpleCampaignResponse> {
    return this.http.post<SendSimpleCampaignResponse>('/sender/simple', data, { authType: 'instance', instanceToken })
  }

  /**
   * Criar envio em massa avançado.
   *
   * Cria um novo envio em massa com configurações avançadas, permitindo definir múltiplos destinatários e mensagens com delays personalizados.
   *
   * `POST /sender/advanced` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendAdvancedCampaign.md
   */
  async createAdvanced(instanceToken: string, data: SendAdvancedCampaignRequest): Promise<SendAdvancedCampaignResponse> {
    return this.http.post<SendAdvancedCampaignResponse>('/sender/advanced', data, { authType: 'instance', instanceToken })
  }

  /**
   * Controlar campanha de envio em massa.
   *
   * `POST /sender/edit` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/editCampaign.md
   */
  async edit(instanceToken: string, data: EditCampaignRequest): Promise<EditCampaignResponse> {
    return this.http.post<EditCampaignResponse>('/sender/edit', data, { authType: 'instance', instanceToken })
  }

  /**
   * Limpar mensagens enviadas.
   *
   * Inicia processo de limpeza de mensagens antigas em lote que já foram enviadas com sucesso. Por padrão, remove mensagens mais antigas que 7 dias.
   *
   * `POST /sender/cleardone` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/clearDoneCampaigns.md
   */
  async clearDone(instanceToken: string, data?: ClearDoneCampaignsRequest): Promise<ClearDoneCampaignsResponse> {
    return this.http.post<ClearDoneCampaignsResponse>('/sender/cleardone', data, { authType: 'instance', instanceToken })
  }

  /**
   * Limpar toda fila de mensagens.
   *
   * Remove todas as mensagens da fila de envio em massa, incluindo mensagens pendentes e já enviadas. Esta é uma operação irreversível.
   *
   * `DELETE /sender/clearall` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/clearAllCampaigns.md
   */
  async clearAll(instanceToken: string): Promise<ClearAllCampaignsResponse> {
    return this.http.delete<ClearAllCampaignsResponse>('/sender/clearall', undefined, { authType: 'instance', instanceToken })
  }

  /**
   * Listar campanhas de envio.
   *
   * Retorna as campanhas de envio em massa da instância atual, ordenadas das mais recentes para as mais antigas.
   *
   * `GET /sender/listfolders` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/listCampaignFolders.md
   */
  async list(instanceToken: string, query?: ListCampaignFoldersQuery): Promise<ListCampaignFoldersResponse> {
    return this.http.get<ListCampaignFoldersResponse>('/sender/listfolders', { authType: 'instance', instanceToken, params: query })
  }

  /**
   * Listar mensagens de uma campanha.
   *
   * Lista as mensagens de uma campanha com filtro por status e paginação, permitindo acompanhar progresso e localizar falhas.
   *
   * `POST /sender/listmessages` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/listCampaignMessages.md
   */
  async getMessages(instanceToken: string, data?: ListCampaignMessagesRequest): Promise<ListCampaignMessagesResponse> {
    return this.http.post<ListCampaignMessagesResponse>('/sender/listmessages', data, { authType: 'instance', instanceToken })
  }

  /**
   * Consultar estado e métricas das campanhas.
   *
   * Retorna uma fotografia do processador de campanhas da instância: estado atual, campanha em execução, ritmo observado e próximo envio agendado.
   *
   * `GET /sender/stats` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getCampaignStats.md
   */
  async getStats(instanceToken: string): Promise<GetCampaignStatsResponse> {
    return this.http.get<GetCampaignStatsResponse>('/sender/stats', { authType: 'instance', instanceToken })
  }

  // ---------------------------------------------------------------------------
  // Atalhos
  // ---------------------------------------------------------------------------

  /** Pausa uma campanha. Atalho para `edit()` com `action: 'stop'`. */
  async stop(instanceToken: string, folderId: string): Promise<EditCampaignResponse> {
    return this.edit(instanceToken, { folder_id: folderId, action: 'stop' })
  }

  /** Retoma uma campanha pausada. Atalho para `edit()` com `action: 'continue'`. */
  async continue(instanceToken: string, folderId: string): Promise<EditCampaignResponse> {
    return this.edit(instanceToken, { folder_id: folderId, action: 'continue' })
  }

  /** Apaga uma campanha. Atalho para `edit()` com `action: 'delete'`. */
  async remove(instanceToken: string, folderId: string): Promise<EditCampaignResponse> {
    return this.edit(instanceToken, { folder_id: folderId, action: 'delete' })
  }

  /** Dispara imediatamente uma campanha agendada. Atalho para `edit()` com `action: 'send_now'`. */
  async sendNow(instanceToken: string, folderId: string): Promise<EditCampaignResponse> {
    return this.edit(instanceToken, { folder_id: folderId, action: 'send_now' })
  }

  /**
   * Reagenda uma campanha. Atalho para `edit()` com `action: 'reschedule'`.
   * @param scheduledFor timestamp de agendamento, no formato aceito pela API em `scheduled_for`
   */
  async reschedule(instanceToken: string, folderId: string, scheduledFor: number): Promise<EditCampaignResponse> {
    return this.edit(instanceToken, { folder_id: folderId, action: 'reschedule', scheduled_for: scheduledFor })
  }
}
