/**
 * UAZAPI SDK - Instance Module
 *
 * Ciclo de vida da instância: criação, conexão, status, privacidade, presença e configurações.
 *
 * @module instance
 */

import type { HttpClient } from '../http-client'
import type {
  CreateInstanceRequest,
  CreateInstanceResponse,
  ListAllInstancesResponse,
  RotateInstanceTokenRequest,
  RotateInstanceTokenResponse,
  UpdateAdminFieldsRequest,
  UpdateAdminFieldsResponse,
  ConnectInstanceRequest,
  ConnectInstanceResponse,
  DisconnectInstanceResponse,
  ResetInstanceResponse,
  GetInstanceStatusResponse,
  GetWAMessageLimitsResponse,
  UpdateInstanceNameRequest,
  UpdateInstanceNameResponse,
  DeleteInstanceResponse,
  GetInstancePrivacyResponse,
  SetPrivacySettingRequest,
  SetPrivacySettingResponse,
  UpdateInstancePresenceRequest,
  UpdateInstancePresenceResponse,
  GetHistorySyncStatusResponse,
  UpdateDelaySettingsRequest,
  UpdateDelaySettingsResponse,
  UpdateFieldsMapRequest,
  UpdateFieldsMapResponse,
} from '../generated/aliases'

export class InstanceModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Criar Instancia.
   *
   * `POST /instance/create` · **Auth:** `admintoken`
   * @see https://docs.uazapi.com/reference/createInstance.md
   */
  async create(data: CreateInstanceRequest): Promise<CreateInstanceResponse> {
    return this.http.post<CreateInstanceResponse>('/instance/create', data, { authType: 'admin' })
  }

  /**
   * Listar todas as instâncias.
   *
   * Retorna uma lista completa de todas as instâncias do sistema, incluindo: - ID e nome de cada instância - Status atual (disconnected, connecting, connected, hibernated) - Data de criação - Última desconexão e motivo - Informações de perfil (se conectado)
   *
   * `GET /instance/all` · **Auth:** `admintoken`
   * @see https://docs.uazapi.com/reference/listAllInstances.md
   */
  async listAll(): Promise<ListAllInstancesResponse> {
    return this.http.get<ListAllInstancesResponse>('/instance/all', { authType: 'admin' })
  }

  /**
   * Rotacionar token da instância.
   *
   * Gera um novo `token` para a instância e invalida o antigo na hora. A sessão do WhatsApp continua conectada (não precisa ler o QR code de novo) e a aplicação não reinicia.
   *
   * `POST /instance/token/rotate` · **Auth:** `admintoken`
   * @see https://docs.uazapi.com/reference/rotateInstanceToken.md
   */
  async rotateToken(data: RotateInstanceTokenRequest): Promise<RotateInstanceTokenResponse> {
    return this.http.post<RotateInstanceTokenResponse>('/instance/token/rotate', data, { authType: 'admin' })
  }

  /**
   * Atualizar campos administrativos.
   *
   * Atualiza os campos administrativos (adminField01/adminField02) de uma instância.
   *
   * `POST /instance/updateAdminFields` · **Auth:** `admintoken`
   * @see https://docs.uazapi.com/reference/updateAdminFields.md
   */
  async updateAdminFields(data: UpdateAdminFieldsRequest): Promise<UpdateAdminFieldsResponse> {
    return this.http.post<UpdateAdminFieldsResponse>('/instance/updateAdminFields', data, { authType: 'admin' })
  }

  /**
   * Conectar instância ao WhatsApp.
   *
   * Inicia a conexão da instância com o WhatsApp.
   *
   * `POST /instance/connect` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/connectInstance.md
   */
  async connect(instanceToken: string, data?: ConnectInstanceRequest): Promise<ConnectInstanceResponse> {
    return this.http.post<ConnectInstanceResponse>('/instance/connect', data, { authType: 'instance', instanceToken })
  }

  /**
   * Desconectar instância.
   *
   * `POST /instance/disconnect` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/disconnectInstance.md
   */
  async disconnect(instanceToken: string): Promise<DisconnectInstanceResponse> {
    return this.http.post<DisconnectInstanceResponse>('/instance/disconnect', undefined, { authType: 'instance', instanceToken })
  }

  /**
   * Reiniciar a conexão da instância.
   *
   * Solicita uma retomada controlada da conexão sem apagar a instância nem o pareamento existente. Use quando a sessão estiver presa ou os envios não estiverem progredindo.
   *
   * `POST /instance/reset` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/resetInstance.md
   */
  async reset(instanceToken: string): Promise<ResetInstanceResponse> {
    return this.http.post<ResetInstanceResponse>('/instance/reset', undefined, { authType: 'instance', instanceToken })
  }

  /**
   * Verificar status da instância.
   *
   * Retorna o status atual de uma instância, incluindo: - Estado da conexão - QR code atualizado (se em processo de conexão) - Código de pareamento (se disponível) - Informações da última desconexão - Detalhes completos da instância
   *
   * `GET /instance/status` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getInstanceStatus.md
   */
  async getStatus(instanceToken: string): Promise<GetInstanceStatusResponse> {
    return this.http.get<GetInstanceStatusResponse>('/instance/status', { authType: 'instance', instanceToken })
  }

  /**
   * Consultar limites atuais de novas conversas no WhatsApp.
   *
   * Consulta o estado atual de limitação do WhatsApp para a conta atualmente conectada.
   *
   * `GET /instance/wa_messages_limits` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getWAMessageLimits.md
   */
  async getMessageLimits(instanceToken: string): Promise<GetWAMessageLimitsResponse> {
    return this.http.get<GetWAMessageLimitsResponse>('/instance/wa_messages_limits', { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar nome da instância.
   *
   * Atualiza o nome usado para identificar a instância em painéis, listagens e integrações. A operação não altera o nome do perfil no WhatsApp; para isso, use `POST /profile/name`. O nome da instância não precisa ser único.
   *
   * `POST /instance/updateInstanceName` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateInstanceName.md
   */
  async rename(instanceToken: string, data: UpdateInstanceNameRequest): Promise<UpdateInstanceNameResponse> {
    return this.http.post<UpdateInstanceNameResponse>('/instance/updateInstanceName', data, { authType: 'instance', instanceToken })
  }

  /**
   * Deletar instância.
   *
   * Remove a instância do sistema. Quando a remoção não puder ser concluída imediatamente, a API retorna `202` e finaliza o processo de forma assíncrona. Repetir a requisição durante esse período é seguro.
   *
   * `DELETE /instance` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/deleteInstance.md
   */
  async delete(instanceToken: string): Promise<DeleteInstanceResponse> {
    return this.http.delete<DeleteInstanceResponse>('/instance', undefined, { authType: 'instance', instanceToken })
  }

  /**
   * Buscar configurações de privacidade.
   *
   * Busca as configurações de privacidade atuais da conta do WhatsApp atualmente conectada.
   *
   * `GET /instance/privacy` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getInstancePrivacy.md
   */
  async getPrivacy(instanceToken: string): Promise<GetInstancePrivacyResponse> {
    return this.http.get<GetInstancePrivacyResponse>('/instance/privacy', { authType: 'instance', instanceToken })
  }

  /**
   * Alterar configurações de privacidade.
   *
   * Altera uma ou múltiplas configurações de privacidade da conta do WhatsApp atualmente conectada de forma otimizada.
   *
   * `POST /instance/privacy` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/setPrivacySetting.md
   */
  async setPrivacy(instanceToken: string, data: SetPrivacySettingRequest): Promise<SetPrivacySettingResponse> {
    return this.http.post<SetPrivacySettingResponse>('/instance/privacy', data, { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar status de presença da instância.
   *
   * Atualiza o status de presença global da conta do WhatsApp atualmente conectada. Este endpoint permite: 1. Definir se a conta aparece como disponível ("online") ou indisponível 2. Controlar o status de presença para todos os contatos 3. Salvar o estado atual da presença para a conta conectada
   *
   * `POST /instance/presence` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateInstancePresence.md
   */
  async setPresence(instanceToken: string, data: UpdateInstancePresenceRequest): Promise<UpdateInstancePresenceResponse> {
    return this.http.post<UpdateInstancePresenceResponse>('/instance/presence', data, { authType: 'instance', instanceToken })
  }

  /**
   * Consultar o processamento do histórico inicial.
   *
   * Retorna o diagnóstico em memória da sincronização de histórico iniciada no pareamento mais recente desta instância. Não inicia uma nova sincronização.
   *
   * `GET /instance/history-sync/status` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getHistorySyncStatus.md
   */
  async getHistorySyncStatus(instanceToken: string): Promise<GetHistorySyncStatusResponse> {
    return this.http.get<GetHistorySyncStatusResponse>('/instance/history-sync/status', { authType: 'instance', instanceToken })
  }

  /**
   * Configurar delay entre mensagens async.
   *
   * Configura o intervalo de tempo entre mensagens diretas enviadas com `async=true`.
   *
   * `POST /instance/updateDelaySettings` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateDelaySettings.md
   */
  async updateDelaySettings(instanceToken: string, data: UpdateDelaySettingsRequest): Promise<UpdateDelaySettingsResponse> {
    return this.http.post<UpdateDelaySettingsResponse>('/instance/updateDelaySettings', data, { authType: 'instance', instanceToken })
  }

  /**
   * Nomear campos personalizados de leads.
   *
   * Configura os rótulos dos 20 campos personalizados de leads de uma instância. Esta operação não altera os valores armazenados nos chats e não cria aliases para placeholders.
   *
   * `POST /instance/updateFieldsMap` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateFieldsMap.md
   */
  async updateFieldsMap(instanceToken: string, data: UpdateFieldsMapRequest): Promise<UpdateFieldsMapResponse> {
    return this.http.post<UpdateFieldsMapResponse>('/instance/updateFieldsMap', data, { authType: 'instance', instanceToken })
  }
}
