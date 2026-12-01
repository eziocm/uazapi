/**
 * UAZAPI SDK - Message Module
 *
 * Ações em mensagens: presença, download, busca, recibos, histórico, leitura, reação, edição, exclusão, fixação e fila async.
 *
 * @module message
 */

import type { HttpClient } from '../http-client'
import type {
  SendPresenceRequest,
  SendPresenceResponse,
  DownloadMessageRequest,
  DownloadMessageResponse,
  FindMessagesRequest,
  FindMessagesResponse,
  GetMessageReceiptsRequest,
  GetMessageReceiptsResponse,
  RequestHistorySyncRequest,
  RequestHistorySyncResponse,
  ReloadMessageRequest,
  ReloadMessageResponse,
  MarkMessageReadRequest,
  MarkMessageReadResponse,
  ReactToMessageRequest,
  ReactToMessageResponse,
  DeleteMessageRequest,
  DeleteMessageResponse,
  EditMessageRequest,
  EditMessageResponse,
  PinMessageRequest,
  PinMessageResponse,
  GetAsyncQueueStatusResponse,
  ClearAsyncQueueResponse,
} from '../generated/aliases'

export class MessageModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Enviar atualização de presença.
   *
   * Envia uma atualização de presença para um contato ou grupo de forma **assíncrona**.
   *
   * `POST /message/presence` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendPresence.md
   */
  async presence(instanceToken: string, data: SendPresenceRequest): Promise<SendPresenceResponse> {
    return this.http.post<SendPresenceResponse>('/message/presence', data, { authType: 'instance', instanceToken })
  }

  /**
   * Baixar arquivo de uma mensagem.
   *
   * Baixa o arquivo associado a uma mensagem de mídia (imagem, vídeo, áudio, documento ou sticker).
   *
   * Se `transcribe` for `true` e `openai_apikey` não for informado, usa o
   * `openaiApiKey` configurado no cliente.
   *
   * `POST /message/download` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/downloadMessage.md
   */
  async download(instanceToken: string, data: DownloadMessageRequest): Promise<DownloadMessageResponse> {
    const body =
      data.transcribe && !data.openai_apikey && this.http.openaiApiKey
        ? { ...data, openai_apikey: this.http.openaiApiKey }
        : data
    return this.http.post<DownloadMessageResponse>('/message/download', body, { authType: 'instance', instanceToken })
  }

  /**
   * Buscar mensagens em um chat.
   *
   * `POST /message/find` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/findMessages.md
   */
  async find(instanceToken: string, data: FindMessagesRequest): Promise<FindMessagesResponse> {
    return this.http.post<FindMessagesResponse>('/message/find', data, { authType: 'instance', instanceToken })
  }

  /**
   * Status da mensagem em grupo.
   *
   * Mostra quem recebeu e quem leu uma mensagem que você enviou num grupo: primeiro um resumo com os totais, depois a lista de cada participante. `source` diz de onde veio a resposta.
   *
   * `POST /message/status` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getMessageReceipts.md
   */
  async getReceipts(instanceToken: string, data: GetMessageReceiptsRequest): Promise<GetMessageReceiptsResponse> {
    return this.http.post<GetMessageReceiptsResponse>('/message/status', data, { authType: 'instance', instanceToken })
  }

  /**
   * Solicitar histórico sob demanda de um chat.
   *
   * Solicita ao WhatsApp um sync sob demanda de mensagens antigas de um chat, para trás a partir de uma mensagem de referência (âncora).
   *
   * `POST /message/history-sync` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/requestHistorySync.md
   */
  async requestHistorySync(instanceToken: string, data: RequestHistorySyncRequest): Promise<RequestHistorySyncResponse> {
    return this.http.post<RequestHistorySyncResponse>('/message/history-sync', data, { authType: 'instance', instanceToken })
  }

  /**
   * Recuperar mensagem que não abriu.
   *
   * Pede ao celular conectado uma nova cópia de uma mensagem que chegou sem abrir.
   *
   * `POST /message/reload` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/reloadMessage.md
   */
  async reload(instanceToken: string, data: ReloadMessageRequest): Promise<ReloadMessageResponse> {
    return this.http.post<ReloadMessageResponse>('/message/reload', data, { authType: 'instance', instanceToken })
  }

  /**
   * Marcar mensagens como lidas.
   *
   * Marca uma ou mais mensagens como lidas. Este endpoint permite: 1. Marcar múltiplas mensagens como lidas de uma vez 2. Atualizar o status de leitura no WhatsApp 3. Sincronizar o status de leitura entre dispositivos
   *
   * `POST /message/markread` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/markMessageRead.md
   */
  async markAsRead(instanceToken: string, data: MarkMessageReadRequest): Promise<MarkMessageReadResponse> {
    return this.http.post<MarkMessageReadResponse>('/message/markread', data, { authType: 'instance', instanceToken })
  }

  /**
   * Enviar reação a uma mensagem.
   *
   * Envia uma reação (emoji) a uma mensagem específica.
   *
   * `POST /message/react` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/reactToMessage.md
   */
  async react(instanceToken: string, data: ReactToMessageRequest): Promise<ReactToMessageResponse> {
    return this.http.post<ReactToMessageResponse>('/message/react', data, { authType: 'instance', instanceToken })
  }

  /**
   * Apagar Mensagem Para Todos.
   *
   * Apaga uma mensagem para todos os participantes da conversa.
   *
   * `POST /message/delete` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/deleteMessage.md
   */
  async delete(instanceToken: string, data: DeleteMessageRequest): Promise<DeleteMessageResponse> {
    return this.http.post<DeleteMessageResponse>('/message/delete', data, { authType: 'instance', instanceToken })
  }

  /**
   * Edita uma mensagem enviada.
   *
   * Edita o conteúdo de uma mensagem já enviada usando a funcionalidade nativa do WhatsApp.
   *
   * `POST /message/edit` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/editMessage.md
   */
  async edit(instanceToken: string, data: EditMessageRequest): Promise<EditMessageResponse> {
    return this.http.post<EditMessageResponse>('/message/edit', data, { authType: 'instance', instanceToken })
  }

  /**
   * Fixa ou desafixa uma mensagem.
   *
   * Fixa ou desafixa uma mensagem específica usando a funcionalidade nativa do WhatsApp.
   *
   * `POST /message/pin` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/pinMessage.md
   */
  async pin(instanceToken: string, data: PinMessageRequest): Promise<PinMessageResponse> {
    return this.http.post<PinMessageResponse>('/message/pin', data, { authType: 'instance', instanceToken })
  }

  /**
   * Consultar fila async de envio direto.
   *
   * Retorna um resumo simples da fila de envio `async=true` da instância atual autenticada.
   *
   * `GET /message/async` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getAsyncQueueStatus.md
   */
  async getAsyncQueue(instanceToken: string): Promise<GetAsyncQueueStatusResponse> {
    return this.http.get<GetAsyncQueueStatusResponse>('/message/async', { authType: 'instance', instanceToken })
  }

  /**
   * Limpar fila async de envio direto.
   *
   * Cancela toda a fila de envio `async=true` da instância e marca as mensagens pendentes como `Canceled`.
   *
   * `DELETE /message/async` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/clearAsyncQueue.md
   */
  async clearAsyncQueue(instanceToken: string): Promise<ClearAsyncQueueResponse> {
    return this.http.delete<ClearAsyncQueueResponse>('/message/async', undefined, { authType: 'instance', instanceToken })
  }

  // ---------------------------------------------------------------------------
  // Atalhos
  // ---------------------------------------------------------------------------

  /**
   * Transcreve um áudio. Atalho para `download()` com `transcribe: true`
   * (usa o `openaiApiKey` do cliente quando `openai_apikey` não é informado).
   */
  async transcribe(
    instanceToken: string,
    data: Omit<DownloadMessageRequest, 'transcribe'>
  ): Promise<DownloadMessageResponse> {
    return this.download(instanceToken, { ...data, transcribe: true })
  }
}
