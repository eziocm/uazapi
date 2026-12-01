/**
 * UAZAPI SDK - QuickReply Module
 *
 * Respostas rápidas.
 *
 * @module quickreply
 */

import type { HttpClient } from '../http-client'
import type {
  ListQuickRepliesPaginatedQuery,
  ListQuickRepliesPaginatedResponse,
  CreateQuickReplyRequest,
  CreateQuickReplyResponse,
  GetQuickReplyResponse,
  UpdateQuickReplyRequest,
  UpdateQuickReplyResponse,
} from '../generated/aliases'

export class QuickReplyModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Listar respostas rápidas.
   *
   * Lista as respostas rápidas da instância, de qualquer tipo, por ordem de atalho.
   *
   * `GET /quick-replies` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/listQuickRepliesPaginated.md
   */
  async list(instanceToken: string, query?: ListQuickRepliesPaginatedQuery): Promise<ListQuickRepliesPaginatedResponse> {
    return this.http.get<ListQuickRepliesPaginatedResponse>('/quick-replies', { authType: 'instance', instanceToken, params: query })
  }

  /**
   * Criar resposta rápida.
   *
   * Guarda uma mensagem pronta de qualquer tipo: texto, arquivo, contato, localização, menu ou PIX, para usar no atendimento.
   *
   * `POST /quick-replies` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/createQuickReply.md
   */
  async create(instanceToken: string, data: CreateQuickReplyRequest): Promise<CreateQuickReplyResponse> {
    return this.http.post<CreateQuickReplyResponse>('/quick-replies', data, { authType: 'instance', instanceToken })
  }

  /**
   * Ver resposta rápida.
   *
   * Devolve a resposta rápida pelo `id`.
   *
   * `GET /quick-replies/{id}` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getQuickReply.md
   */
  async get(instanceToken: string, id: string): Promise<GetQuickReplyResponse> {
    return this.http.get<GetQuickReplyResponse>(`/quick-replies/${encodeURIComponent(id)}`, { authType: 'instance', instanceToken })
  }

  /**
   * Editar resposta rápida.
   *
   * Altera só os campos enviados. `message` substitui a mensagem inteira; trocar ou remover um arquivo apaga o anterior. Se outra edição trocar a mensagem ao mesmo tempo, esta volta `409` com `conflict` e nada é gravado. Respostas no WhatsApp Business continuam só de texto.
   *
   * `PATCH /quick-replies/{id}` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateQuickReply.md
   */
  async update(instanceToken: string, id: string, data: UpdateQuickReplyRequest): Promise<UpdateQuickReplyResponse> {
    return this.http.patch<UpdateQuickReplyResponse>(`/quick-replies/${encodeURIComponent(id)}`, data, { authType: 'instance', instanceToken })
  }

  /**
   * Apagar resposta rápida.
   *
   * Apaga a resposta rápida e o arquivo guardado, se houver. Respostas no WhatsApp Business são apagadas lá também.
   *
   * `DELETE /quick-replies/{id}` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/deleteQuickReply.md
   */
  async delete(instanceToken: string, id: string): Promise<void> {
    await this.http.delete<void>(`/quick-replies/${encodeURIComponent(id)}`, undefined, { authType: 'instance', instanceToken })
  }
}
