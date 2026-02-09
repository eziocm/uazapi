/**
 * UAZAPI SDK - QuickReply Module
 *
 * Gerenciamento de respostas rápidas.
 *
 * @module quickreply
 */

import type { HttpClient } from '../http-client'
import type { QuickReply, EditQuickReplyRequest } from '../types'

export class QuickReplyModule {
  constructor(private readonly http: HttpClient) {}

  /** Lista todas as respostas rápidas. GET /quickreply/showall */
  async list(instanceToken: string): Promise<QuickReply[]> {
    return this.http.get<QuickReply[]>('/quickreply/showall', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Cria, atualiza ou exclui uma resposta rápida. POST /quickreply/edit */
  async edit(instanceToken: string, data: EditQuickReplyRequest): Promise<void> {
    await this.http.post<void>(
      '/quickreply/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
