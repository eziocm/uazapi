/**
 * UAZAPI SDK - Group Module
 *
 * Grupos e comunidades: criação, convites, participantes e configurações.
 *
 * @module group
 */

import type { HttpClient } from '../http-client'
import type {
  CreateGroupRequest,
  CreateGroupResponse,
  GetGroupInfoRequest,
  GetGroupInfoResponse,
  GetGroupInviteInfoRequest,
  GetGroupInviteInfoResponse,
  GetGroupInviteLinkResponse,
  JoinGroupRequest,
  JoinGroupResponse,
  LeaveGroupRequest,
  LeaveGroupResponse,
  ListGroupsQuery,
  ListGroupsResponse,
  RefreshGroupsRequest,
  RefreshGroupsResponse,
  ResetGroupInviteCodeRequest,
  ResetGroupInviteCodeResponse,
  UpdateGroupAnnounceRequest,
  UpdateGroupAnnounceResponse,
  UpdateGroupJoinApprovalRequest,
  UpdateGroupJoinApprovalResponse,
  UpdateGroupMemberAddModeRequest,
  UpdateGroupMemberAddModeResponse,
  UpdateGroupDescriptionRequest,
  UpdateGroupDescriptionResponse,
  UpdateGroupEphemeralRequest,
  UpdateGroupEphemeralResponse,
  UpdateGroupImageRequest,
  UpdateGroupImageResponse,
  UpdateGroupLockedRequest,
  UpdateGroupLockedResponse,
  UpdateGroupNameRequest,
  UpdateGroupNameResponse,
  UpdateGroupParticipantsRequest,
  UpdateGroupParticipantsResponse,
  CreateCommunityRequest,
  CreateCommunityResponse,
  EditCommunityGroupsRequest,
  EditCommunityGroupsResponse,
} from '../generated/aliases'

export class GroupModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Criar um novo grupo.
   *
   * Cria um grupo com participantes iniciais opcionais. O WhatsApp inclui o criador automaticamente.
   *
   * `POST /group/create` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/createGroup.md
   */
  async create(instanceToken: string, data: CreateGroupRequest): Promise<CreateGroupResponse> {
    return this.http.post<CreateGroupResponse>('/group/create', data, { authType: 'instance', instanceToken })
  }

  /**
   * Consultar detalhes e membros de um grupo.
   *
   * Use esta operação depois de selecionar um grupo na listagem. Informe apenas `groupjid` para receber dados, participantes conhecidos e permissões daquele grupo.
   *
   * `POST /group/info` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getGroupInfo.md
   */
  async getInfo(instanceToken: string, data: GetGroupInfoRequest): Promise<GetGroupInfoResponse> {
    return this.http.post<GetGroupInfoResponse>('/group/info', data, { authType: 'instance', instanceToken })
  }

  /**
   * Obter informações de um grupo pelo código de convite.
   *
   * Mostra os dados de um grupo a partir do link de convite ou do código, sem entrar nele.
   *
   * `POST /group/inviteInfo` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getGroupInviteInfo.md
   */
  async inviteInfo(instanceToken: string, data: GetGroupInviteInfoRequest): Promise<GetGroupInviteInfoResponse> {
    return this.http.post<GetGroupInviteInfoResponse>('/group/inviteInfo', data, { authType: 'instance', instanceToken })
  }

  /**
   * Gerar link de convite para um grupo.
   *
   * Retorna o link de convite para o grupo especificado. Esta operação requer que a conta conectada seja administradora do grupo.
   *
   * `GET /group/invitelink/{groupJID}` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getGroupInviteLink.md
   */
  async getInviteLink(instanceToken: string, groupJID: string): Promise<GetGroupInviteLinkResponse> {
    return this.http.get<GetGroupInviteLinkResponse>(`/group/invitelink/${encodeURIComponent(groupJID)}`, { authType: 'instance', instanceToken })
  }

  /**
   * Entrar em um grupo usando código de convite.
   *
   * Entra num grupo pelo link de convite do grupo (`https://chat.whatsapp.com/<código>`) ou só pelo código.
   *
   * `POST /group/join` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/joinGroup.md
   */
  async join(instanceToken: string, data: JoinGroupRequest): Promise<JoinGroupResponse> {
    return this.http.post<JoinGroupResponse>('/group/join', data, { authType: 'instance', instanceToken })
  }

  /**
   * Sair de um grupo.
   *
   * Remove o usuário atual de um grupo específico do WhatsApp.
   *
   * `POST /group/leave` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/leaveGroup.md
   */
  async leave(instanceToken: string, data: LeaveGroupRequest): Promise<LeaveGroupResponse> {
    return this.http.post<LeaveGroupResponse>('/group/leave', data, { authType: 'instance', instanceToken })
  }

  /**
   * Listar todos os grupos (legado)
   *
   * Mantido para integrações existentes. Retorna a coleção de grupos sem paginação e pode produzir uma resposta grande. Para novas integrações, prefira POST /group/list.
   *
   * `GET /group/list` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/listGroups.md
   */
  async list(instanceToken: string, query?: ListGroupsQuery): Promise<ListGroupsResponse> {
    return this.http.get<ListGroupsResponse>('/group/list', { authType: 'instance', instanceToken, params: query })
  }

  /**
   * Listar grupos em páginas (recomendado)
   *
   * Use esta operação para buscar grupos e escolher qual abrir. Prefira uma página de resumos sem a lista de membros; consulte POST /group/info quando precisar dos detalhes de um grupo.
   *
   * `POST /group/list` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/refreshGroups.md
   */
  async listPaginated(instanceToken: string, data: RefreshGroupsRequest): Promise<RefreshGroupsResponse> {
    return this.http.post<RefreshGroupsResponse>('/group/list', data, { authType: 'instance', instanceToken })
  }

  /**
   * Resetar código de convite do grupo.
   *
   * Gera um novo código de convite para o grupo, invalidando o código de convite anterior. Somente administradores do grupo podem realizar esta ação.
   *
   * `POST /group/resetInviteCode` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/resetGroupInviteCode.md
   */
  async resetInviteCode(instanceToken: string, data: ResetGroupInviteCodeRequest): Promise<ResetGroupInviteCodeResponse> {
    return this.http.post<ResetGroupInviteCodeResponse>('/group/resetInviteCode', data, { authType: 'instance', instanceToken })
  }

  /**
   * Configurar permissões de envio de mensagens no grupo.
   *
   * Define as permissões de envio de mensagens no grupo, permitindo restringir o envio apenas para administradores.
   *
   * `POST /group/updateAnnounce` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateGroupAnnounce.md
   */
  async updateAnnounce(instanceToken: string, data: UpdateGroupAnnounceRequest): Promise<UpdateGroupAnnounceResponse> {
    return this.http.post<UpdateGroupAnnounceResponse>('/group/updateAnnounce', data, { authType: 'instance', instanceToken })
  }

  /**
   * Configurar aprovação para entrada no grupo.
   *
   * Define se novos participantes precisam ser aprovados antes de entrar no grupo. No objeto retornado em `group` e também em `/group/info`, esse estado aparece no campo `IsJoinApprovalRequired`.
   *
   * `POST /group/updateJoinApproval` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateGroupJoinApproval.md
   */
  async updateJoinApproval(instanceToken: string, data: UpdateGroupJoinApprovalRequest): Promise<UpdateGroupJoinApprovalResponse> {
    return this.http.post<UpdateGroupJoinApprovalResponse>('/group/updateJoinApproval', data, { authType: 'instance', instanceToken })
  }

  /**
   * Configurar quem pode adicionar novos membros ao grupo.
   *
   * Define quem tem permissão para adicionar novos participantes diretamente ao grupo. No objeto retornado em `group` e também em `/group/info`, esse estado aparece no campo `MemberAddMode`.
   *
   * `POST /group/updateMemberAddMode` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateGroupMemberAddMode.md
   */
  async updateMemberAddMode(instanceToken: string, data: UpdateGroupMemberAddModeRequest): Promise<UpdateGroupMemberAddModeResponse> {
    return this.http.post<UpdateGroupMemberAddModeResponse>('/group/updateMemberAddMode', data, { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar descrição do grupo.
   *
   * Altera a descrição (tópico) do grupo WhatsApp especificado. Requer que o usuário seja administrador do grupo. A descrição aparece na tela de informações do grupo e pode ser visualizada por todos os participantes.
   *
   * `POST /group/updateDescription` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateGroupDescription.md
   */
  async updateDescription(instanceToken: string, data: UpdateGroupDescriptionRequest): Promise<UpdateGroupDescriptionResponse> {
    return this.http.post<UpdateGroupDescriptionResponse>('/group/updateDescription', data, { authType: 'instance', instanceToken })
  }

  /**
   * Configurar mensagens temporárias em grupo.
   *
   * Define o temporizador de mensagens temporárias (disappearing messages) de um grupo.
   *
   * `POST /group/ephemeral` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateGroupEphemeral.md
   */
  async updateEphemeral(instanceToken: string, data: UpdateGroupEphemeralRequest): Promise<UpdateGroupEphemeralResponse> {
    return this.http.post<UpdateGroupEphemeralResponse>('/group/ephemeral', data, { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar imagem do grupo.
   *
   * Altera a imagem do grupo especificado. A imagem pode ser enviada como URL ou como string base64.
   *
   * `POST /group/updateImage` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateGroupImage.md
   */
  async updateImage(instanceToken: string, data: UpdateGroupImageRequest): Promise<UpdateGroupImageResponse> {
    return this.http.post<UpdateGroupImageResponse>('/group/updateImage', data, { authType: 'instance', instanceToken })
  }

  /**
   * Configurar permissão de edição do grupo.
   *
   * Define se apenas administradores podem editar as informações do grupo. Quando bloqueado (locked=true), apenas administradores podem alterar nome, descrição, imagem e outras configurações do grupo. Quando desbloqueado (locked=false), qualquer participante pode editar as informações.
   *
   * `POST /group/updateLocked` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateGroupLocked.md
   */
  async updateLocked(instanceToken: string, data: UpdateGroupLockedRequest): Promise<UpdateGroupLockedResponse> {
    return this.http.post<UpdateGroupLockedResponse>('/group/updateLocked', data, { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar nome do grupo.
   *
   * Altera o nome de um grupo do WhatsApp. Apenas administradores do grupo podem realizar esta operação. O nome do grupo deve seguir as diretrizes do WhatsApp e ter entre 1 e 25 caracteres.
   *
   * `POST /group/updateName` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateGroupName.md
   */
  async updateName(instanceToken: string, data: UpdateGroupNameRequest): Promise<UpdateGroupNameResponse> {
    return this.http.post<UpdateGroupNameResponse>('/group/updateName', data, { authType: 'instance', instanceToken })
  }

  /**
   * Gerenciar participantes do grupo.
   *
   * Gerencia participantes do grupo através de diferentes ações: - Adicionar ou remover participantes - Promover ou rebaixar administradores - Aprovar ou rejeitar solicitações pendentes
   *
   * `POST /group/updateParticipants` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateGroupParticipants.md
   */
  async updateParticipants(instanceToken: string, data: UpdateGroupParticipantsRequest): Promise<UpdateGroupParticipantsResponse> {
    return this.http.post<UpdateGroupParticipantsResponse>('/group/updateParticipants', data, { authType: 'instance', instanceToken })
  }

  /**
   * Criar uma comunidade.
   *
   * Cria uma nova comunidade no WhatsApp. Uma comunidade é uma estrutura que permite agrupar múltiplos grupos relacionados sob uma única administração.
   *
   * `POST /community/create` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/createCommunity.md
   */
  async createCommunity(instanceToken: string, data: CreateCommunityRequest): Promise<CreateCommunityResponse> {
    return this.http.post<CreateCommunityResponse>('/community/create', data, { authType: 'instance', instanceToken })
  }

  /**
   * Gerenciar grupos em uma comunidade.
   *
   * Adiciona ou remove grupos de uma comunidade do WhatsApp. Apenas administradores da comunidade podem executar estas operações.
   *
   * `POST /community/editgroups` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/editCommunityGroups.md
   */
  async editCommunityGroups(instanceToken: string, data: EditCommunityGroupsRequest): Promise<EditCommunityGroupsResponse> {
    return this.http.post<EditCommunityGroupsResponse>('/community/editgroups', data, { authType: 'instance', instanceToken })
  }

  // ---------------------------------------------------------------------------
  // Atalhos
  // ---------------------------------------------------------------------------

  /** Adiciona participantes do grupo. Atalho para `updateParticipants()` com `action: 'add'`. */
  async addParticipants(instanceToken: string, groupjid: string, participants: string[]): Promise<UpdateGroupParticipantsResponse> {
    return this.updateParticipants(instanceToken, { groupjid, action: 'add', participants })
  }

  /** Remove participantes do grupo. Atalho para `updateParticipants()` com `action: 'remove'`. */
  async removeParticipants(instanceToken: string, groupjid: string, participants: string[]): Promise<UpdateGroupParticipantsResponse> {
    return this.updateParticipants(instanceToken, { groupjid, action: 'remove', participants })
  }

  /** Promove participantes a admin do grupo. Atalho para `updateParticipants()` com `action: 'promote'`. */
  async promoteParticipants(instanceToken: string, groupjid: string, participants: string[]): Promise<UpdateGroupParticipantsResponse> {
    return this.updateParticipants(instanceToken, { groupjid, action: 'promote', participants })
  }

  /** Remove admin de participantes do grupo. Atalho para `updateParticipants()` com `action: 'demote'`. */
  async demoteParticipants(instanceToken: string, groupjid: string, participants: string[]): Promise<UpdateGroupParticipantsResponse> {
    return this.updateParticipants(instanceToken, { groupjid, action: 'demote', participants })
  }

  /** Aprova solicitações de entrada do grupo. Atalho para `updateParticipants()` com `action: 'approve'`. */
  async approveParticipants(instanceToken: string, groupjid: string, participants: string[]): Promise<UpdateGroupParticipantsResponse> {
    return this.updateParticipants(instanceToken, { groupjid, action: 'approve', participants })
  }

  /** Rejeita solicitações de entrada do grupo. Atalho para `updateParticipants()` com `action: 'reject'`. */
  async rejectParticipants(instanceToken: string, groupjid: string, participants: string[]): Promise<UpdateGroupParticipantsResponse> {
    return this.updateParticipants(instanceToken, { groupjid, action: 'reject', participants })
  }
}
