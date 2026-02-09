/**
 * UAZAPI SDK - Chat Operations Module
 *
 * Operações em chats/conversas: listagem, arquivamento, fixação,
 * silenciamento, busca, bloqueio, labels, leads.
 *
 * @module chat
 */

import type { HttpClient } from '../http-client'
import type {
  ChatData,
  ChatActionRequest,
  SearchChatsRequest,
  ChatFindRequest,
  ChatLabelsRequest,
  EditLeadRequest,
} from '../types'

export class ChatModule {
  constructor(private readonly http: HttpClient) {}

  /** Lista todos os chats/conversas da instância. */
  async list(instanceToken: string): Promise<ChatData[]> {
    return this.http.get<ChatData[]>('/chat/list', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Arquiva/desarquiva um chat (v2: toggle unificado). POST /chat/archive */
  async archive(instanceToken: string, data: ChatActionRequest): Promise<void> {
    await this.http.post<void>(
      '/chat/archive',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** @deprecated Use `archive()` na v2 (toggle) */
  async unarchive(instanceToken: string, data: ChatActionRequest): Promise<void> {
    await this.http.post<void>(
      '/chat/archive',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Deleta um chat/conversa. */
  async delete(instanceToken: string, data: ChatActionRequest): Promise<void> {
    await this.http.post<void>(
      '/chat/delete',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Fixa/desfixa um chat (v2: toggle unificado). POST /chat/pin */
  async pin(instanceToken: string, data: ChatActionRequest): Promise<void> {
    await this.http.post<void>(
      '/chat/pin',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** @deprecated Use `pin()` na v2 (toggle) */
  async unpin(instanceToken: string, data: ChatActionRequest): Promise<void> {
    await this.http.post<void>(
      '/chat/pin',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Silencia notificações de um chat. */
  async mute(instanceToken: string, data: ChatActionRequest): Promise<void> {
    await this.http.post<void>(
      '/chat/mute',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Busca chats por termo ou filtro. v2: POST /chat/find */
  async search(instanceToken: string, data: SearchChatsRequest | ChatFindRequest): Promise<ChatData[]> {
    return this.http.post<ChatData[]>(
      '/chat/find',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Busca chats (alias para search). v2: POST /chat/find */
  async find(instanceToken: string, data: ChatFindRequest): Promise<ChatData[]> {
    return this.http.post<ChatData[]>(
      '/chat/find',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Gerencia labels de um chat. v2: POST /chat/labels */
  async labels(instanceToken: string, data: ChatLabelsRequest): Promise<void> {
    await this.http.post<void>(
      '/chat/labels',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Edita informações de lead de um chat. v2: POST /chat/editLead */
  async editLead(instanceToken: string, data: EditLeadRequest): Promise<void> {
    await this.http.post<void>(
      '/chat/editLead',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
