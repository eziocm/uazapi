/**
 * UAZAPI SDK - Lead Module
 *
 * CRM: dados de lead, conclusão de atendimentos e tags de lead.
 *
 * @module lead
 */

import type { HttpClient } from '../http-client'
import type {
  EditLeadRequest,
  EditLeadResponse,
  ResolveLeadsRequest,
  ResolveLeadsResponse,
  ListLeadTagsResponse,
  EditLeadTagRequest,
  EditLeadTagResponse,
} from '../generated/aliases'

export class LeadModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Edita informações de lead.
   *
   * Atualiza as informações de lead associadas a um chat. Permite modificar status do ticket, atribuição de atendente, posição no kanban, tags e outros campos customizados.
   *
   * `POST /chat/editLead` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/editLead.md
   */
  async edit(instanceToken: string, data: EditLeadRequest): Promise<EditLeadResponse> {
    return this.http.post<EditLeadResponse>('/chat/editLead', data, { authType: 'instance', instanceToken })
  }

  /**
   * Conclui conversas (aguardando você)
   *
   * Tira conversas de "aguardando você" sem responder (o contato mandou "obrigado", por exemplo): `lead_awaitingReply` vira `false` e o pedido de humano (`chatbot_summary`) sai, sem religar a IA. A próxima mensagem do contato volta a ligar a espera.
   *
   * `POST /lead/resolve` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/resolveLeads.md
   */
  async resolve(instanceToken: string, data: ResolveLeadsRequest): Promise<ResolveLeadsResponse> {
    return this.http.post<ResolveLeadsResponse>('/lead/resolve', data, { authType: 'instance', instanceToken })
  }

  /**
   * Lista tags de lead.
   *
   * Retorna as tags pertencentes à instância autenticada. Registros com `kanban=true` representam as colunas ativas do Kanban.
   *
   * `GET /lead/tags` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/listLeadTags.md
   */
  async listTags(instanceToken: string): Promise<ListLeadTagsResponse> {
    return this.http.get<ListLeadTagsResponse>('/lead/tags', { authType: 'instance', instanceToken })
  }

  /**
   * Cria, edita ou apaga uma tag de lead.
   *
   * Cria uma tag quando `id` não é informado ou edita uma tag da instância autenticada quando `id` está presente.
   *
   * `POST /lead/tags/edit` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/editLeadTag.md
   */
  async editTag(instanceToken: string, data: EditLeadTagRequest): Promise<EditLeadTagResponse> {
    return this.http.post<EditLeadTagResponse>('/lead/tags/edit', data, { authType: 'instance', instanceToken })
  }
}
