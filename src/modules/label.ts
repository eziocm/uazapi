/**
 * UAZAPI SDK - Label Management Module
 *
 * Gerenciamento de labels/etiquetas de conversas WhatsApp Business.
 *
 * @module label
 */

import type { HttpClient } from '../http-client'
import type { LabelData, ManageLabelRequest, EditLabelRequest, ChatLabelsRequest } from '../types'

export class LabelModule {
  constructor(private readonly http: HttpClient) {}

  /** Lista todas as labels/etiquetas disponíveis. v2: GET /labels */
  async list(instanceToken: string): Promise<LabelData[]> {
    return this.http.get<LabelData[]>('/labels', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Adiciona ou remove uma label de um chat. v2: POST /chat/labels */
  async manage(instanceToken: string, data: ManageLabelRequest | ChatLabelsRequest): Promise<void> {
    await this.http.post<void>(
      '/chat/labels',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Edita propriedades de uma label (nome, cor). */
  async edit(instanceToken: string, data: EditLabelRequest): Promise<void> {
    await this.http.post<void>(
      '/label/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
