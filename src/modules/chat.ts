/**
 * UAZAPI SDK - Chat Module
 *
 * Operações em conversas: busca, contadores, arquivo, fixação, silêncio, leitura, etiquetas, notas e avatar.
 *
 * @module chat
 */

import type { HttpClient } from '../http-client'
import type {
  FindChatsRequest,
  FindChatsResponse,
  CountChatsResponse,
  DeleteChatRequest,
  DeleteChatResponse,
  ArchiveChatRequest,
  ArchiveChatResponse,
  PinChatRequest,
  PinChatResponse,
  MuteChatRequest,
  MuteChatResponse,
  MarkChatReadRequest,
  MarkChatReadResponse,
  UpdateChatEphemeralRequest,
  UpdateChatEphemeralResponse,
  SetChatLabelsRequest,
  SetChatLabelsResponse,
  GetChatNotesRequest,
  GetChatNotesResponse,
  RefreshChatNotesRequest,
  RefreshChatNotesResponse,
  EditChatNotesRequest,
  EditChatNotesResponse,
  GetChatAvatarRequest,
  GetChatAvatarResponse,
} from '../generated/aliases'

export class ChatModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Busca chats com filtros.
   *
   * Busca chats com diversos filtros e ordenação. Suporta filtros em todos os campos do chat, paginação e ordenação customizada.
   *
   * `POST /chat/find` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/findChats.md
   */
  async find(instanceToken: string, data: FindChatsRequest): Promise<FindChatsResponse> {
    return this.http.post<FindChatsResponse>('/chat/find', data, { authType: 'instance', instanceToken })
  }

  /**
   * Consultar contadores de chats.
   *
   * Retorna contadores totais e não lidos por estado, etiqueta e atendente. Os arrays são retornados vazios quando ainda não há etiquetas ou atendentes.
   *
   * `GET /chat/totalcount` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/countChats.md
   */
  async count(instanceToken: string): Promise<CountChatsResponse> {
    return this.http.get<CountChatsResponse>('/chat/totalcount', { authType: 'instance', instanceToken })
  }

  /**
   * Deleta chat.
   *
   * Remove uma conversa, suas mensagens locais ou ambas, conforme as opções enviadas. Você pode escolher: - Deletar o chat do WhatsApp - Limpar a conversa no WhatsApp - Remover o chat do histórico da instância - Remover apenas as mensagens locais do chat - Qualquer combinação das opções acima Observação: - Se clearChatWhatsApp e deleteChatWhatsApp forem true, o clear tem prioridade.
   *
   * `POST /chat/delete` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/deleteChat.md
   */
  async delete(instanceToken: string, data: DeleteChatRequest): Promise<DeleteChatResponse> {
    return this.http.post<DeleteChatResponse>('/chat/delete', data, { authType: 'instance', instanceToken })
  }

  /**
   * Arquivar/desarquivar chat.
   *
   * Altera o estado de arquivamento de um chat do WhatsApp. - Quando arquivado, o chat é movido para a seção de arquivados no WhatsApp - A ação é sincronizada entre todos os dispositivos conectados - Não afeta as mensagens ou o conteúdo do chat
   *
   * `POST /chat/archive` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/archiveChat.md
   */
  async archive(instanceToken: string, data: ArchiveChatRequest): Promise<ArchiveChatResponse> {
    return this.http.post<ArchiveChatResponse>('/chat/archive', data, { authType: 'instance', instanceToken })
  }

  /**
   * Fixar/desafixar chat.
   *
   * Fixa ou desafixa um chat no topo da lista de conversas. Chats fixados permanecem no topo mesmo quando novas mensagens são recebidas em outros chats.
   *
   * `POST /chat/pin` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/pinChat.md
   */
  async pin(instanceToken: string, data: PinChatRequest): Promise<PinChatResponse> {
    return this.http.post<PinChatResponse>('/chat/pin', data, { authType: 'instance', instanceToken })
  }

  /**
   * Silenciar chat.
   *
   * Silencia notificações de um chat por um período específico. As opções de silenciamento são: * 0 - Remove o silenciamento * 8 - Silencia por 8 horas * 168 - Silencia por 1 semana (168 horas) * -1 - Silencia permanentemente
   *
   * `POST /chat/mute` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/muteChat.md
   */
  async mute(instanceToken: string, data: MuteChatRequest): Promise<MuteChatResponse> {
    return this.http.post<MuteChatResponse>('/chat/mute', data, { authType: 'instance', instanceToken })
  }

  /**
   * Marcar chat como lido/não lido.
   *
   * Atualiza o status de leitura de um chat no WhatsApp.
   *
   * `POST /chat/read` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/markChatRead.md
   */
  async markAsRead(instanceToken: string, data: MarkChatReadRequest): Promise<MarkChatReadResponse> {
    return this.http.post<MarkChatReadResponse>('/chat/read', data, { authType: 'instance', instanceToken })
  }

  /**
   * Configurar mensagens temporárias em chat privado.
   *
   * Define o temporizador de mensagens temporárias (disappearing messages) de um chat privado.
   *
   * `POST /chat/ephemeral` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateChatEphemeral.md
   */
  async updateEphemeral(instanceToken: string, data: UpdateChatEphemeralRequest): Promise<UpdateChatEphemeralResponse> {
    return this.http.post<UpdateChatEphemeralResponse>('/chat/ephemeral', data, { authType: 'instance', instanceToken })
  }

  /**
   * Gerencia labels de um chat.
   *
   * `POST /chat/labels` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/setChatLabels.md
   */
  async labels(instanceToken: string, data: SetChatLabelsRequest): Promise<SetChatLabelsResponse> {
    return this.http.post<SetChatLabelsResponse>('/chat/labels', data, { authType: 'instance', instanceToken })
  }

  /**
   * Consultar notas internas do chat.
   *
   * Retorna `wa_notes` de um chat usando apenas os dados já persistidos localmente.
   *
   * `POST /chat/notes` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getChatNotes.md
   */
  async getNotes(instanceToken: string, data: GetChatNotesRequest): Promise<GetChatNotesResponse> {
    return this.http.post<GetChatNotesResponse>('/chat/notes', data, { authType: 'instance', instanceToken })
  }

  /**
   * Recarregar notas internas do chat no WhatsApp.
   *
   * Faz uma nova leitura das notas internas do chat no WhatsApp antes de retornar o valor atualizado.
   *
   * `POST /chat/notes/refresh` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/refreshChatNotes.md
   */
  async refreshNotes(instanceToken: string, data: RefreshChatNotesRequest): Promise<RefreshChatNotesResponse> {
    return this.http.post<RefreshChatNotesResponse>('/chat/notes/refresh', data, { authType: 'instance', instanceToken })
  }

  /**
   * Editar notas internas do chat.
   *
   * Atualiza `wa_notes` de um chat via app state do WhatsApp e persiste o resultado localmente.
   *
   * `POST /chat/notes/edit` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/editChatNotes.md
   */
  async editNotes(instanceToken: string, data: EditChatNotesRequest): Promise<EditChatNotesResponse> {
    return this.http.post<EditChatNotesResponse>('/chat/notes/edit', data, { authType: 'instance', instanceToken })
  }

  /**
   * Consultar avatar de um chat.
   *
   * Retorna a URL temporária da imagem de uma conversa individual ou grupo. Use `preview=true` para solicitar a imagem reduzida ou `preview=false` para solicitar a imagem completa.
   *
   * `POST /chat/avatar` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getChatAvatar.md
   */
  async getAvatar(instanceToken: string, data: GetChatAvatarRequest): Promise<GetChatAvatarResponse> {
    return this.http.post<GetChatAvatarResponse>('/chat/avatar', data, { authType: 'instance', instanceToken })
  }

  // ---------------------------------------------------------------------------
  // Atalhos
  // ---------------------------------------------------------------------------

  /** Desarquiva um chat. Atalho para `archive()` com `archive: false`. */
  async unarchive(instanceToken: string, number: string): Promise<ArchiveChatResponse> {
    return this.archive(instanceToken, { number, archive: false })
  }

  /** Desafixa um chat. Atalho para `pin()` com `pin: false`. */
  async unpin(instanceToken: string, number: string): Promise<PinChatResponse> {
    return this.pin(instanceToken, { number, pin: false })
  }
}
