/**
 * UAZAPI SDK - Group Management Module
 *
 * Gerenciamento de grupos WhatsApp: criação, informações, atualização,
 * participantes, convite, foto, comunidades.
 *
 * @module group
 */

import type { HttpClient } from '../http-client'
import type {
  CreateGroupRequest,
  CreateGroupResponse,
  GetGroupInfoRequest,
  GroupInfo,
  UpdateGroupRequest,
  GroupParticipantsRequest,
  LeaveGroupRequest,
  GetInviteLinkRequest,
  GetInviteLinkResponse,
  SetGroupPhotoRequest,
  UpdateParticipantsRequest,
  UpdateGroupNameRequest,
  UpdateGroupDescriptionRequest,
  UpdateGroupImageRequest,
  InviteInfoRequest,
  JoinGroupRequest,
  UpdateAnnounceRequest,
  UpdateLockedRequest,
  ResetInviteCodeRequest,
  CreateCommunityRequest,
  EditCommunityGroupsRequest,
} from '../types'

export class GroupModule {
  constructor(private readonly http: HttpClient) {}

  /** Cria um novo grupo WhatsApp. */
  async create(instanceToken: string, data: CreateGroupRequest): Promise<CreateGroupResponse> {
    return this.http.post<CreateGroupResponse>(
      '/group/create',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Obtém informações detalhadas de um grupo. */
  async getInfo(instanceToken: string, data: GetGroupInfoRequest): Promise<GroupInfo> {
    return this.http.post<GroupInfo>(
      '/group/info',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Lista todos os grupos da instância. */
  async list(instanceToken: string): Promise<GroupInfo[]> {
    return this.http.get<GroupInfo[]>('/group/list', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** @deprecated Use `updateName()` e `updateDescription()` na v2 */
  async update(instanceToken: string, data: UpdateGroupRequest): Promise<void> {
    if (data.name) {
      await this.updateName(instanceToken, { groupjid: data.groupjid, name: data.name })
    }
    if (data.description) {
      await this.updateDescription(instanceToken, { groupjid: data.groupjid, description: data.description })
    }
  }

  /** Atualiza o nome do grupo. v2: POST /group/updateName */
  async updateName(instanceToken: string, data: UpdateGroupNameRequest): Promise<void> {
    await this.http.post<void>(
      '/group/updateName',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Atualiza a descrição do grupo. v2: POST /group/updateDescription */
  async updateDescription(instanceToken: string, data: UpdateGroupDescriptionRequest): Promise<void> {
    await this.http.post<void>(
      '/group/updateDescription',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Gerencia participantes unificado. v2: POST /group/updateParticipants */
  async updateParticipants(instanceToken: string, data: UpdateParticipantsRequest): Promise<void> {
    await this.http.post<void>(
      '/group/updateParticipants',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Adiciona participantes ao grupo. Wrapper para updateParticipants. */
  async addParticipants(instanceToken: string, data: GroupParticipantsRequest): Promise<void> {
    await this.updateParticipants(instanceToken, {
      groupjid: data.groupjid, action: 'add', participants: data.participants,
    })
  }

  /** Remove participantes do grupo. Wrapper para updateParticipants. */
  async removeParticipants(instanceToken: string, data: GroupParticipantsRequest): Promise<void> {
    await this.updateParticipants(instanceToken, {
      groupjid: data.groupjid, action: 'remove', participants: data.participants,
    })
  }

  /** Promove participantes a administradores. Wrapper para updateParticipants. */
  async promoteParticipants(instanceToken: string, data: GroupParticipantsRequest): Promise<void> {
    await this.updateParticipants(instanceToken, {
      groupjid: data.groupjid, action: 'promote', participants: data.participants,
    })
  }

  /** Remove status de admin de participantes. Wrapper para updateParticipants. */
  async demoteParticipants(instanceToken: string, data: GroupParticipantsRequest): Promise<void> {
    await this.updateParticipants(instanceToken, {
      groupjid: data.groupjid, action: 'demote', participants: data.participants,
    })
  }

  /** Sai de um grupo. */
  async leave(instanceToken: string, data: LeaveGroupRequest): Promise<void> {
    await this.http.post<void>(
      '/group/leave',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Gera link de convite do grupo. */
  async getInviteLink(instanceToken: string, data: GetInviteLinkRequest): Promise<GetInviteLinkResponse> {
    return this.http.post<GetInviteLinkResponse>(
      '/group/inviteInfo',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Obtém informações de um convite. v2: POST /group/inviteInfo */
  async inviteInfo(instanceToken: string, data: InviteInfoRequest): Promise<unknown> {
    return this.http.post<unknown>(
      '/group/inviteInfo',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Entra em um grupo por link de convite. v2: POST /group/join */
  async join(instanceToken: string, data: JoinGroupRequest): Promise<unknown> {
    return this.http.post<unknown>(
      '/group/join',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Define a foto de perfil do grupo. v2: POST /group/updateImage */
  async setPhoto(instanceToken: string, data: SetGroupPhotoRequest | UpdateGroupImageRequest): Promise<void> {
    await this.http.post<void>(
      '/group/updateImage',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Atualiza a imagem do grupo. v2: POST /group/updateImage */
  async updateImage(instanceToken: string, data: UpdateGroupImageRequest): Promise<void> {
    await this.http.post<void>(
      '/group/updateImage',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Atualiza modo anúncio do grupo. v2: POST /group/updateAnnounce */
  async updateAnnounce(instanceToken: string, data: UpdateAnnounceRequest): Promise<void> {
    await this.http.post<void>(
      '/group/updateAnnounce',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Atualiza modo trancado do grupo. v2: POST /group/updateLocked */
  async updateLocked(instanceToken: string, data: UpdateLockedRequest): Promise<void> {
    await this.http.post<void>(
      '/group/updateLocked',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Reseta o link de convite do grupo. v2: POST /group/resetInviteCode */
  async resetInviteCode(instanceToken: string, data: ResetInviteCodeRequest): Promise<unknown> {
    return this.http.post<unknown>(
      '/group/resetInviteCode',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Community
  // ---------------------------------------------------------------------------

  /** Cria uma comunidade WhatsApp. v2: POST /community/create */
  async createCommunity(instanceToken: string, data: CreateCommunityRequest): Promise<unknown> {
    return this.http.post<unknown>(
      '/community/create',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Gerencia grupos em uma comunidade. v2: POST /community/editgroups */
  async editCommunityGroups(instanceToken: string, data: EditCommunityGroupsRequest): Promise<void> {
    await this.http.post<void>(
      '/community/editgroups',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
