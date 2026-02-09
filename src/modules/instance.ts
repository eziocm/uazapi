/**
 * UAZAPI SDK - Instance Management Module
 *
 * Gerenciamento de instâncias WhatsApp: criação, conexão, status,
 * desconexão, logout, exclusão, presença e perfil.
 *
 * @module instance
 */

import type { HttpClient } from '../http-client'
import type {
  CreateInstanceRequest,
  CreateInstanceResponse,
  InstanceStatusResponse,
  ConnectInstanceRequest,
  ConnectInstanceResponse,
  SetPresenceRequest,
  UpdateProfileRequest,
  RenameInstanceRequest,
  InstanceData,
  UpdateInstanceNameRequest,
  UpdateChatbotSettingsRequest,
  UpdateFieldsMapRequest,
} from '../types'

export class InstanceModule {
  constructor(private readonly http: HttpClient) {}

  // ---------------------------------------------------------------------------
  // Admin Operations (requerem admintoken)
  // ---------------------------------------------------------------------------

  /** Cria/inicializa uma nova instância WhatsApp. **Auth:** `admintoken` */
  async create(data: CreateInstanceRequest): Promise<CreateInstanceResponse> {
    return this.http.post<CreateInstanceResponse>(
      '/instance/init',
      data as unknown as Record<string, unknown>,
      { authType: 'admin' }
    )
  }

  /** Lista todas as instâncias cadastradas. **Auth:** `admintoken` */
  async listAll(): Promise<InstanceData[]> {
    return this.http.get<InstanceData[]>('/instance/all', { authType: 'admin' })
  }

  /** Exclui uma instância pelo nome. **Auth:** `admintoken` */
  async deleteByName(instanceName: string): Promise<void> {
    await this.http.delete<void>(`/instance/delete/${instanceName}`, undefined, {
      authType: 'admin',
    })
  }

  // ---------------------------------------------------------------------------
  // Instance Operations (requerem token da instância)
  // ---------------------------------------------------------------------------

  /** Verifica o status de conexão da instância. */
  async getStatus(instanceToken: string): Promise<InstanceStatusResponse> {
    return this.http.get<InstanceStatusResponse>('/instance/status', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Conecta a instância gerando QR Code ou Pair Code. */
  async connect(
    instanceToken: string,
    data?: ConnectInstanceRequest
  ): Promise<ConnectInstanceResponse> {
    const body = data?.phone ? { phone: data.phone } : undefined
    return this.http.post<ConnectInstanceResponse>(
      '/instance/connect',
      body,
      { authType: 'instance', instanceToken }
    )
  }

  /** Desconecta a instância mantendo os dados da sessão. */
  async disconnect(instanceToken: string): Promise<void> {
    await this.http.post<void>('/instance/disconnect', undefined, {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Faz logout da instância removendo os dados da sessão. */
  async logout(instanceToken: string): Promise<void> {
    await this.http.post<void>('/instance/logout', undefined, {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Exclui a instância permanentemente. */
  async delete(instanceToken: string): Promise<void> {
    await this.http.delete<void>('/instance/delete', undefined, {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Reinicia a instância. */
  async restart(instanceToken: string): Promise<void> {
    await this.http.post<void>('/instance/restart', undefined, {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Define o estado de presença da instância no WhatsApp. */
  async setPresence(instanceToken: string, data: SetPresenceRequest): Promise<void> {
    await this.http.post<void>(
      '/instance/presence',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /**
   * Atualiza o perfil da instância (nome, status/about).
   * @deprecated Use `client.profile.setName()` e `client.profile.setImage()` na v2
   */
  async updateProfile(instanceToken: string, data: UpdateProfileRequest): Promise<void> {
    await this.http.post<void>(
      '/instance/profile',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Renomeia a instância. v2: POST /instance/updateInstanceName */
  async rename(instanceToken: string, data: RenameInstanceRequest | UpdateInstanceNameRequest): Promise<void> {
    await this.http.post<void>(
      '/instance/updateInstanceName',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Atualiza as configurações do chatbot na instância. v2: POST /instance/updatechatbotsettings */
  async updateChatbotSettings(instanceToken: string, data: UpdateChatbotSettingsRequest): Promise<void> {
    await this.http.post<void>(
      '/instance/updatechatbotsettings',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Atualiza o mapa de campos personalizados de leads (CRM). v2: POST /instance/updateFieldsMap */
  async updateFieldsMap(instanceToken: string, data: UpdateFieldsMapRequest): Promise<void> {
    await this.http.post<void>(
      '/instance/updateFieldsMap',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
