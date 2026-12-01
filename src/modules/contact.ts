/**
 * UAZAPI SDK - Contact Module
 *
 * Contatos e agenda: listagem, verificação de números, detalhes e bloqueios.
 *
 * @module contact
 */

import type { HttpClient } from '../http-client'
import type {
  CheckContactsQuery,
  CheckContactsResponse,
  ListContactsRequest,
  ListContactsResponse,
  AddContactRequest,
  AddContactResponse,
  RemoveContactRequest,
  RemoveContactResponse,
  GetChatDetailsRequest,
  GetChatDetailsResponse,
  CheckChatRequest,
  CheckChatResponse,
  BlockChatRequest,
  BlockChatResponse,
  GetBlocklistResponse,
} from '../generated/aliases'

export class ContactModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Retorna lista de contatos do WhatsApp.
   *
   * Retorna a lista de contatos do WhatsApp conforme o filtro informado em `contactScope`.
   *
   * `GET /contacts` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/checkContacts.md
   */
  async list(instanceToken: string, query?: CheckContactsQuery): Promise<CheckContactsResponse> {
    return this.http.get<CheckContactsResponse>('/contacts', { authType: 'instance', instanceToken, params: query })
  }

  /**
   * Listar todos os contatos com paginacao.
   *
   * Retorna uma lista paginada de contatos da conta do WhatsApp atualmente conectada. Use este endpoint (POST) para controlar `limit` e `offset` via corpo da requisicao. O campo `contactScope` permite escolher entre contatos da agenda, fora da agenda ou todos os contatos conhecidos. A rota GET `/contacts` continua disponivel para quem prefere a lista completa sem paginacao.
   *
   * `POST /contacts/list` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/listContacts.md
   */
  async listPaginated(instanceToken: string, data: ListContactsRequest): Promise<ListContactsResponse> {
    return this.http.post<ListContactsResponse>('/contacts/list', data, { authType: 'instance', instanceToken })
  }

  /**
   * Adiciona um contato à agenda.
   *
   * Adiciona um novo contato à agenda do celular.
   *
   * `POST /contact/add` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/addContact.md
   */
  async add(instanceToken: string, data: AddContactRequest): Promise<AddContactResponse> {
    return this.http.post<AddContactResponse>('/contact/add', data, { authType: 'instance', instanceToken })
  }

  /**
   * Remove um contato da agenda.
   *
   * Remove um contato da agenda do celular.
   *
   * `POST /contact/remove` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/removeContact.md
   */
  async remove(instanceToken: string, data: RemoveContactRequest): Promise<RemoveContactResponse> {
    return this.http.post<RemoveContactResponse>('/contact/remove', data, { authType: 'instance', instanceToken })
  }

  /**
   * Consultar detalhes de um chat.
   *
   * Retorna os dados disponíveis para apresentar ou editar uma conversa: identificação, nomes conhecidos, telefone, foto, estado do chat, dados de lead e informações de grupo quando aplicáveis.
   *
   * `POST /chat/details` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getChatDetails.md
   */
  async getDetails(instanceToken: string, data: GetChatDetailsRequest): Promise<GetChatDetailsResponse> {
    return this.http.post<GetChatDetailsResponse>('/chat/details', data, { authType: 'instance', instanceToken })
  }

  /**
   * Verificar Números no WhatsApp.
   *
   * Verifica se números fornecidos estão registrados no WhatsApp e retorna informações detalhadas.
   *
   * `POST /chat/check` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/checkChat.md
   */
  async checkNumber(instanceToken: string, data: CheckChatRequest): Promise<CheckChatResponse> {
    return this.http.post<CheckChatResponse>('/chat/check', data, { authType: 'instance', instanceToken })
  }

  /**
   * Bloqueia ou desbloqueia contato do WhatsApp.
   *
   * Bloqueia ou desbloqueia um contato do WhatsApp. Contatos bloqueados não podem enviar mensagens para a instância e a instância não pode enviar mensagens para eles.
   *
   * `POST /chat/block` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/blockChat.md
   */
  async block(instanceToken: string, data: BlockChatRequest): Promise<BlockChatResponse> {
    return this.http.post<BlockChatResponse>('/chat/block', data, { authType: 'instance', instanceToken })
  }

  /**
   * Lista contatos bloqueados.
   *
   * Retorna a lista completa de contatos que foram bloqueados pela instância. Esta lista é atualizada em tempo real conforme contatos são bloqueados/desbloqueados.
   *
   * `GET /chat/blocklist` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getBlocklist.md
   */
  async blocklist(instanceToken: string): Promise<GetBlocklistResponse> {
    return this.http.get<GetBlocklistResponse>('/chat/blocklist', { authType: 'instance', instanceToken })
  }

  // ---------------------------------------------------------------------------
  // Atalhos
  // ---------------------------------------------------------------------------

  /** Desbloqueia um contato. Atalho para `block()` com `block: false`. */
  async unblock(instanceToken: string, number: string): Promise<BlockChatResponse> {
    return this.block(instanceToken, { number, block: false })
  }
}
