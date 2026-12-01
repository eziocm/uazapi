/**
 * UAZAPI SDK - Newsletter Module
 *
 * Canais (newsletters): criação, descoberta, mensagens, inscrição, administração e configurações.
 *
 * @module newsletter
 */

import type { HttpClient } from '../http-client'
import type {
  CreateNewsletterRequest,
  CreateNewsletterResponse,
  ListNewslettersResponse,
  GetNewsletterInfoRequest,
  GetNewsletterInfoResponse,
  GetNewsletterInfoWithInviteRequest,
  GetNewsletterInfoWithInviteResponse,
  SubscribeNewsletterLiveUpdatesRequest,
  SubscribeNewsletterLiveUpdatesResponse,
  GetNewsletterMessagesRequest,
  GetNewsletterMessagesResponse,
  EditNewsletterMessageRequest,
  EditNewsletterMessageResponse,
  DeleteNewsletterMessageRequest,
  DeleteNewsletterMessageResponse,
  MarkNewsletterViewedRequest,
  MarkNewsletterViewedResponse,
  ReactNewsletterMessageRequest,
  ReactNewsletterMessageResponse,
  FollowNewsletterRequest,
  FollowNewsletterResponse,
  UnfollowNewsletterRequest,
  UnfollowNewsletterResponse,
  MuteNewsletterRequest,
  MuteNewsletterResponse,
  UnmuteNewsletterRequest,
  UnmuteNewsletterResponse,
  DeleteNewsletterRequest,
  DeleteNewsletterResponse,
  UpdateNewsletterPictureRequest,
  UpdateNewsletterPictureResponse,
  UpdateNewsletterNameRequest,
  UpdateNewsletterNameResponse,
  UpdateNewsletterDescriptionRequest,
  UpdateNewsletterDescriptionResponse,
  UpdateNewsletterSettingsRequest,
  UpdateNewsletterSettingsResponse,
  SearchNewsletterDirectoryRequest,
  SearchNewsletterDirectoryResponse,
  InviteNewsletterAdminRequest,
  InviteNewsletterAdminResponse,
  AcceptNewsletterAdminInviteRequest,
  AcceptNewsletterAdminInviteResponse,
  RemoveNewsletterAdminRequest,
  RemoveNewsletterAdminResponse,
  RevokeNewsletterAdminInviteRequest,
  RevokeNewsletterAdminInviteResponse,
  TransferNewsletterOwnershipRequest,
  TransferNewsletterOwnershipResponse,
} from '../generated/aliases'

export class NewsletterModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Criar canal.
   *
   * Cria um novo canal/newsletter no WhatsApp.
   *
   * `POST /newsletter/create` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/createNewsletter.md
   */
  async create(instanceToken: string, data: CreateNewsletterRequest): Promise<CreateNewsletterResponse> {
    return this.http.post<CreateNewsletterResponse>('/newsletter/create', data, { authType: 'instance', instanceToken })
  }

  /**
   * Listar canais inscritos.
   *
   * Lista os canais seguidos pela conta conectada. Use para montar uma tela de canais antes de consultar posts, silenciar notificações ou deixar de seguir.
   *
   * `GET /newsletter/list` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/listNewsletters.md
   */
  async list(instanceToken: string): Promise<ListNewslettersResponse> {
    return this.http.get<ListNewslettersResponse>('/newsletter/list', { authType: 'instance', instanceToken })
  }

  /**
   * Buscar informações de um canal.
   *
   * Retorna nome, descrição, imagem e demais informações disponíveis de um canal pelo `jid`. Use antes de exibir o canal ou executar ações administrativas.
   *
   * `POST /newsletter/info` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getNewsletterInfo.md
   */
  async getInfo(instanceToken: string, data: GetNewsletterInfoRequest): Promise<GetNewsletterInfoResponse> {
    return this.http.post<GetNewsletterInfoResponse>('/newsletter/info', data, { authType: 'instance', instanceToken })
  }

  /**
   * Buscar canal por link-chave de convite.
   *
   * Resolve uma chave de convite e apresenta as informações do canal antes da entrada, sem exigir que a conta já siga esse canal.
   *
   * `POST /newsletter/link` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getNewsletterInfoWithInvite.md
   */
  async getInfoByInvite(instanceToken: string, data: GetNewsletterInfoWithInviteRequest): Promise<GetNewsletterInfoWithInviteResponse> {
    return this.http.post<GetNewsletterInfoWithInviteResponse>('/newsletter/link', data, { authType: 'instance', instanceToken })
  }

  /**
   * Assinar live updates temporários de um canal.
   *
   * Assina temporariamente os live updates internos do WhatsApp para um canal.
   *
   * `POST /newsletter/subscribe` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/subscribeNewsletterLiveUpdates.md
   */
  async subscribeLiveUpdates(instanceToken: string, data: SubscribeNewsletterLiveUpdatesRequest): Promise<SubscribeNewsletterLiveUpdatesResponse> {
    return this.http.post<SubscribeNewsletterLiveUpdatesResponse>('/newsletter/subscribe', data, { authType: 'instance', instanceToken })
  }

  /**
   * Buscar mensagens de um canal.
   *
   * Busca diretamente no WhatsApp os posts/mensagens de um canal (newsletter).
   *
   * `POST /newsletter/messages` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getNewsletterMessages.md
   */
  async getMessages(instanceToken: string, data: GetNewsletterMessagesRequest): Promise<GetNewsletterMessagesResponse> {
    return this.http.post<GetNewsletterMessagesResponse>('/newsletter/messages', data, { authType: 'instance', instanceToken })
  }

  /**
   * Editar mensagem recente de um canal.
   *
   * Edita o conteúdo de um post recente de newsletter diretamente no WhatsApp.
   *
   * `POST /newsletter/messages/edit` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/editNewsletterMessage.md
   */
  async editMessage(instanceToken: string, data: EditNewsletterMessageRequest): Promise<EditNewsletterMessageResponse> {
    return this.http.post<EditNewsletterMessageResponse>('/newsletter/messages/edit', data, { authType: 'instance', instanceToken })
  }

  /**
   * Deletar mensagem recente de um canal.
   *
   * Apaga um post recente de newsletter diretamente no WhatsApp.
   *
   * `POST /newsletter/messages/delete` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/deleteNewsletterMessage.md
   */
  async deleteMessage(instanceToken: string, data: DeleteNewsletterMessageRequest): Promise<DeleteNewsletterMessageResponse> {
    return this.http.post<DeleteNewsletterMessageResponse>('/newsletter/messages/delete', data, { authType: 'instance', instanceToken })
  }

  /**
   * Marcar posts do canal como visualizados.
   *
   * Marca um ou mais posts do canal como visualizados usando `serverid`.
   *
   * `POST /newsletter/viewed` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/markNewsletterViewed.md
   */
  async markViewed(instanceToken: string, data: MarkNewsletterViewedRequest): Promise<MarkNewsletterViewedResponse> {
    return this.http.post<MarkNewsletterViewedResponse>('/newsletter/viewed', data, { authType: 'instance', instanceToken })
  }

  /**
   * Reagir a um post do canal.
   *
   * Envia, altera ou remove uma reação de um post do canal.
   *
   * `POST /newsletter/reaction` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/reactNewsletterMessage.md
   */
  async react(instanceToken: string, data: ReactNewsletterMessageRequest): Promise<ReactNewsletterMessageResponse> {
    return this.http.post<ReactNewsletterMessageResponse>('/newsletter/reaction', data, { authType: 'instance', instanceToken })
  }

  /**
   * Seguir canal.
   *
   * Faz a conta conectada seguir um canal, que então passa a aparecer na listagem e fica disponível para consulta de posts.
   *
   * `POST /newsletter/follow` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/followNewsletter.md
   */
  async follow(instanceToken: string, data: FollowNewsletterRequest): Promise<FollowNewsletterResponse> {
    return this.http.post<FollowNewsletterResponse>('/newsletter/follow', data, { authType: 'instance', instanceToken })
  }

  /**
   * Deixar de seguir canal.
   *
   * Remove o canal da lista seguida pela conta conectada sem apagar o canal nem seus posts.
   *
   * `POST /newsletter/unfollow` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/unfollowNewsletter.md
   */
  async unfollow(instanceToken: string, data: UnfollowNewsletterRequest): Promise<UnfollowNewsletterResponse> {
    return this.http.post<UnfollowNewsletterResponse>('/newsletter/unfollow', data, { authType: 'instance', instanceToken })
  }

  /**
   * Silenciar canal.
   *
   * Silencia as notificações de um canal sem deixar de segui-lo; os posts continuam disponíveis para consulta.
   *
   * `POST /newsletter/mute` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/muteNewsletter.md
   */
  async mute(instanceToken: string, data: MuteNewsletterRequest): Promise<MuteNewsletterResponse> {
    return this.http.post<MuteNewsletterResponse>('/newsletter/mute', data, { authType: 'instance', instanceToken })
  }

  /**
   * Remover mute do canal.
   *
   * Reativa as notificações de um canal anteriormente silenciado, mantendo a inscrição e o histórico disponíveis.
   *
   * `POST /newsletter/unmute` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/unmuteNewsletter.md
   */
  async unmute(instanceToken: string, data: UnmuteNewsletterRequest): Promise<UnmuteNewsletterResponse> {
    return this.http.post<UnmuteNewsletterResponse>('/newsletter/unmute', data, { authType: 'instance', instanceToken })
  }

  /**
   * Deletar canal.
   *
   * Exclui um canal administrado pela conta conectada. Para apenas parar de acompanhar um canal, use a operação de deixar de seguir.
   *
   * `POST /newsletter/delete` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/deleteNewsletter.md
   */
  async delete(instanceToken: string, data: DeleteNewsletterRequest): Promise<DeleteNewsletterResponse> {
    return this.http.post<DeleteNewsletterResponse>('/newsletter/delete', data, { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar foto do canal.
   *
   * Atualiza a imagem do canal/newsletter.
   *
   * `POST /newsletter/picture` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateNewsletterPicture.md
   */
  async updatePicture(instanceToken: string, data: UpdateNewsletterPictureRequest): Promise<UpdateNewsletterPictureResponse> {
    return this.http.post<UpdateNewsletterPictureResponse>('/newsletter/picture', data, { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar nome do canal.
   *
   * Altera o nome público de um canal administrado pela conta conectada, facilitando sua identificação pelos participantes.
   *
   * `POST /newsletter/name` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateNewsletterName.md
   */
  async updateName(instanceToken: string, data: UpdateNewsletterNameRequest): Promise<UpdateNewsletterNameResponse> {
    return this.http.post<UpdateNewsletterNameResponse>('/newsletter/name', data, { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar descrição do canal.
   *
   * Atualiza a descrição pública do canal para explicar o tema, a frequência e o conteúdo publicado.
   *
   * `POST /newsletter/description` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateNewsletterDescription.md
   */
  async updateDescription(instanceToken: string, data: UpdateNewsletterDescriptionRequest): Promise<UpdateNewsletterDescriptionResponse> {
    return this.http.post<UpdateNewsletterDescriptionResponse>('/newsletter/description', data, { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar configurações do canal.
   *
   * Atualiza configurações do canal/newsletter.
   *
   * `POST /newsletter/settings` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateNewsletterSettings.md
   */
  async updateSettings(instanceToken: string, data: UpdateNewsletterSettingsRequest): Promise<UpdateNewsletterSettingsResponse> {
    return this.http.post<UpdateNewsletterSettingsResponse>('/newsletter/settings', data, { authType: 'instance', instanceToken })
  }

  /**
   * Pesquisar canais públicos.
   *
   * Pesquisa canais/newsletters públicos no diretório do WhatsApp pelo texto.
   *
   * `POST /newsletter/search` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/searchNewsletterDirectory.md
   */
  async search(instanceToken: string, data: SearchNewsletterDirectoryRequest): Promise<SearchNewsletterDirectoryResponse> {
    return this.http.post<SearchNewsletterDirectoryResponse>('/newsletter/search', data, { authType: 'instance', instanceToken })
  }

  /**
   * Convidar admin do canal.
   *
   * Envia a um telefone um convite para administrar o canal. O acesso só muda depois que o destinatário aceitar.
   *
   * `POST /newsletter/admin/invite` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/inviteNewsletterAdmin.md
   */
  async inviteAdmin(instanceToken: string, data: InviteNewsletterAdminRequest): Promise<InviteNewsletterAdminResponse> {
    return this.http.post<InviteNewsletterAdminResponse>('/newsletter/admin/invite', data, { authType: 'instance', instanceToken })
  }

  /**
   * Aceitar convite de admin do canal.
   *
   * Aceita um convite pendente e torna a conta conectada administradora do canal informado.
   *
   * `POST /newsletter/admin/accept` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/acceptNewsletterAdminInvite.md
   */
  async acceptAdminInvite(instanceToken: string, data: AcceptNewsletterAdminInviteRequest): Promise<AcceptNewsletterAdminInviteResponse> {
    return this.http.post<AcceptNewsletterAdminInviteResponse>('/newsletter/admin/accept', data, { authType: 'instance', instanceToken })
  }

  /**
   * Remover admin do canal.
   *
   * Remove as permissões administrativas de um participante pelo telefone sem deixar de segui-lo automaticamente.
   *
   * `POST /newsletter/admin/remove` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/removeNewsletterAdmin.md
   */
  async removeAdmin(instanceToken: string, data: RemoveNewsletterAdminRequest): Promise<RemoveNewsletterAdminResponse> {
    return this.http.post<RemoveNewsletterAdminResponse>('/newsletter/admin/remove', data, { authType: 'instance', instanceToken })
  }

  /**
   * Revogar convite de admin do canal.
   *
   * Cancela um convite de administrador que ainda não foi aceito; administradores ativos não são removidos por esta operação.
   *
   * `POST /newsletter/admin/revoke` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/revokeNewsletterAdminInvite.md
   */
  async revokeAdminInvite(instanceToken: string, data: RevokeNewsletterAdminInviteRequest): Promise<RevokeNewsletterAdminInviteResponse> {
    return this.http.post<RevokeNewsletterAdminInviteResponse>('/newsletter/admin/revoke', data, { authType: 'instance', instanceToken })
  }

  /**
   * Transferir dono do canal.
   *
   * Transfere a propriedade do canal para outro telefone.
   *
   * `POST /newsletter/owner/transfer` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/transferNewsletterOwnership.md
   */
  async transferOwnership(instanceToken: string, data: TransferNewsletterOwnershipRequest): Promise<TransferNewsletterOwnershipResponse> {
    return this.http.post<TransferNewsletterOwnershipResponse>('/newsletter/owner/transfer', data, { authType: 'instance', instanceToken })
  }
}
