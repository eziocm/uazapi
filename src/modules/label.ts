/**
 * UAZAPI SDK - Label Module
 *
 * Etiquetas do WhatsApp Business.
 *
 * @module label
 */

import type { HttpClient } from '../http-client'
import type {
  ListLabelsResponse,
  EditLabelRequest,
  EditLabelResponse,
  RefreshLabelsRequest,
  RefreshLabelsResponse,
} from '../generated/aliases'

export class LabelModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Buscar todas as etiquetas.
   *
   * Lista as etiquetas disponíveis para organizar conversas e filtros da instância. Use os IDs retornados em `POST /chat/labels`.
   *
   * `GET /labels` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/listLabels.md
   */
  async list(instanceToken: string): Promise<ListLabelsResponse> {
    return this.http.get<ListLabelsResponse>('/labels', { authType: 'instance', instanceToken })
  }

  /**
   * Criar, editar ou deletar etiqueta.
   *
   * Cria, edita ou deleta uma etiqueta da instância.
   *
   * `POST /label/edit` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/editLabel.md
   */
  async edit(instanceToken: string, data: EditLabelRequest): Promise<EditLabelResponse> {
    return this.http.post<EditLabelResponse>('/label/edit', data, { authType: 'instance', instanceToken })
  }

  /**
   * Iniciar recarga de etiquetas do WhatsApp.
   *
   * Inicia uma nova leitura das etiquetas no WhatsApp sem bloquear a requisição. A resposta confirma apenas que a recarga foi iniciada ou que já existe uma recarga em andamento. Para obter a lista atualizada, consulte `GET /labels` depois.
   *
   * `POST /labels/refresh` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/refreshLabels.md
   */
  async refresh(instanceToken: string, data?: RefreshLabelsRequest): Promise<RefreshLabelsResponse> {
    return this.http.post<RefreshLabelsResponse>('/labels/refresh', data, { authType: 'instance', instanceToken })
  }
}
