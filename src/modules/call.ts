/**
 * UAZAPI SDK - Call Module
 *
 * Gerenciamento de chamadas WhatsApp: iniciar e rejeitar.
 *
 * @module call
 */

import type { HttpClient } from '../http-client'
import type { MakeCallRequest, RejectCallRequest } from '../types'

export class CallModule {
  constructor(private readonly http: HttpClient) {}

  /** Inicia uma chamada de voz. POST /call/make */
  async make(instanceToken: string, data: MakeCallRequest): Promise<unknown> {
    return this.http.post<unknown>(
      '/call/make',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Rejeita uma chamada recebida. POST /call/reject */
  async reject(instanceToken: string, data: RejectCallRequest): Promise<void> {
    await this.http.post<void>(
      '/call/reject',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
