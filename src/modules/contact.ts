/**
 * UAZAPI SDK - Contact Management Module
 *
 * Gerenciamento de contatos: verificação de número, listagem,
 * informações, bloqueio e desbloqueio.
 *
 * @module contact
 */

import type { HttpClient } from '../http-client'
import type {
  CheckNumberRequest,
  CheckNumberResponse,
  ContactInfo,
  BlockContactRequest,
  RemoveContactRequest,
  ChatCheckRequest,
  ChatDetailsRequest,
  ChatBlockRequest,
  ContactsListRequest,
} from '../types'

export class ContactModule {
  constructor(private readonly http: HttpClient) {}

  /** Verifica se um número está registrado no WhatsApp. v2: POST /chat/check */
  async checkNumber(
    instanceToken: string,
    data: CheckNumberRequest | ChatCheckRequest
  ): Promise<CheckNumberResponse> {
    return this.http.post<CheckNumberResponse>(
      '/chat/check',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Lista todos os contatos salvos na instância. v2: GET /contacts */
  async list(instanceToken: string): Promise<ContactInfo[]> {
    return this.http.get<ContactInfo[]>('/contacts', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Lista contatos com paginação. v2: POST /contacts/list */
  async listPaginated(instanceToken: string, data?: ContactsListRequest): Promise<ContactInfo[]> {
    return this.http.post<ContactInfo[]>(
      '/contacts/list',
      (data ?? {}) as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Obtém informações detalhadas de um contato. v2: POST /chat/details */
  async getInfo(instanceToken: string, phone: string): Promise<ContactInfo> {
    return this.http.post<ContactInfo>(
      '/chat/details',
      { chatId: phone } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Obtém detalhes de um chat. v2: POST /chat/details */
  async getDetails(instanceToken: string, data: ChatDetailsRequest): Promise<unknown> {
    return this.http.post<unknown>(
      '/chat/details',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Adiciona um novo contato. */
  async add(
    instanceToken: string,
    contact: ContactInfo
  ): Promise<{ success: boolean }> {
    return this.http.post<{ success: boolean }>(
      '/contact/add',
      contact as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Remove um contato. */
  async remove(
    instanceToken: string,
    data: RemoveContactRequest
  ): Promise<{ success: boolean }> {
    return this.http.post<{ success: boolean }>(
      '/contact/remove',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Bloqueia um contato. v2: POST /chat/block */
  async block(
    instanceToken: string,
    data: BlockContactRequest | ChatBlockRequest
  ): Promise<{ success: boolean }> {
    const body = 'phone' in data
      ? { number: data.phone, action: 'block' }
      : { ...data, action: (data as ChatBlockRequest).action ?? 'block' }
    return this.http.post<{ success: boolean }>(
      '/chat/block',
      body as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Desbloqueia um contato. v2: POST /chat/block com action=unblock */
  async unblock(
    instanceToken: string,
    data: BlockContactRequest | ChatBlockRequest
  ): Promise<{ success: boolean }> {
    const body = 'phone' in data
      ? { number: data.phone, action: 'unblock' }
      : { ...data, action: 'unblock' }
    return this.http.post<{ success: boolean }>(
      '/chat/block',
      body as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Lista contatos bloqueados. v2: GET /chat/blocklist */
  async blocklist(instanceToken: string): Promise<string[]> {
    return this.http.get<string[]>('/chat/blocklist', {
      authType: 'instance',
      instanceToken,
    })
  }
}
