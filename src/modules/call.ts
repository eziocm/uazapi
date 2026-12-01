/**
 * UAZAPI SDK - Call Module
 *
 * Chamadas de voz.
 *
 * @module call
 */

import type { HttpClient } from '../http-client'
import type {
  MakeCallRequest,
  MakeCallResponse,
  RejectCallRequest,
  RejectCallResponse,
} from '../generated/aliases'

export class CallModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Iniciar chamada de voz.
   *
   * Inicia uma chamada de voz para um contato específico. Este endpoint permite: 1. Iniciar chamadas de voz para contatos 2. Funciona apenas com números válidos do WhatsApp 3. O contato receberá uma chamada de voz
   *
   * `POST /call/make` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/makeCall.md
   */
  async make(instanceToken: string, data: MakeCallRequest): Promise<MakeCallResponse> {
    return this.http.post<MakeCallResponse>('/call/make', data, { authType: 'instance', instanceToken })
  }

  /**
   * Rejeitar chamada recebida.
   *
   * Rejeita uma chamada recebida do WhatsApp.
   *
   * `POST /call/reject` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/rejectCall.md
   */
  async reject(instanceToken: string, data: RejectCallRequest): Promise<RejectCallResponse> {
    return this.http.post<RejectCallResponse>('/call/reject', data, { authType: 'instance', instanceToken })
  }
}
