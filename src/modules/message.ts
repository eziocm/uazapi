/**
 * UAZAPI SDK - Message Operations Module
 *
 * Operações em mensagens: download, transcrição, edição, exclusão,
 * leitura, reação, presença e busca.
 *
 * @module message
 */

import type { HttpClient } from '../http-client'
import { UazapiError } from '../http-client'
import type {
  DownloadMessageRequest,
  DownloadMessageResponse,
  EditMessageRequest,
  DeleteMessageRequest,
  MessageOperationResponse,
  SendReactionRequest,
  MessagePresenceRequest,
  FindMessagesRequest,
  MessageReactRequest,
} from '../types'

export class MessageModule {
  constructor(private readonly http: HttpClient) {}

  /** Baixa mídia de uma mensagem e opcionalmente transcreve áudio. */
  async download(
    instanceToken: string,
    data: DownloadMessageRequest
  ): Promise<DownloadMessageResponse> {
    return this.http.post<DownloadMessageResponse>(
      '/message/download',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Transcreve o áudio de uma mensagem usando OpenAI Whisper. */
  async transcribe(
    instanceToken: string,
    messageId: string,
    openaiApiKey?: string
  ): Promise<DownloadMessageResponse> {
    const apiKey = openaiApiKey || this.http.openaiApiKey

    if (!apiKey) {
      throw new UazapiError(
        'OpenAI API key não configurada. Configure via UazapiClientConfig.openaiApiKey ou passe como parâmetro.'
      )
    }

    return this.download(instanceToken, {
      id: messageId,
      return_base64: false,
      generate_mp3: false,
      return_link: false,
      transcribe: true,
      openai_apikey: apiKey,
    })
  }

  /** Edita o texto de uma mensagem já enviada. */
  async edit(
    instanceToken: string,
    data: EditMessageRequest
  ): Promise<MessageOperationResponse> {
    return this.http.post<MessageOperationResponse>(
      '/message/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Deleta uma mensagem para todos no chat. */
  async delete(
    instanceToken: string,
    data: DeleteMessageRequest
  ): Promise<MessageOperationResponse> {
    return this.http.post<MessageOperationResponse>(
      '/message/delete',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Marca uma mensagem como lida. v2: POST /message/markread */
  async markAsRead(
    instanceToken: string,
    messageId: string
  ): Promise<MessageOperationResponse> {
    return this.http.post<MessageOperationResponse>(
      '/message/markread',
      { messageId } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Reage a uma mensagem com emoji. v2: POST /message/react */
  async react(
    instanceToken: string,
    data: MessageReactRequest | SendReactionRequest
  ): Promise<MessageOperationResponse> {
    return this.http.post<MessageOperationResponse>(
      '/message/react',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia presença no chat (typing, recording, paused). v2: POST /message/presence */
  async presence(
    instanceToken: string,
    data: MessagePresenceRequest
  ): Promise<void> {
    await this.http.post<void>(
      '/message/presence',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Busca mensagens em um chat. v2: POST /message/find */
  async find(
    instanceToken: string,
    data: FindMessagesRequest
  ): Promise<unknown[]> {
    return this.http.post<unknown[]>(
      '/message/find',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
