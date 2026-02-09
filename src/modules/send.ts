/**
 * UAZAPI SDK - Send Module
 *
 * Envio de mensagens WhatsApp: texto, mídia, contato, localização,
 * menus, carrossel, enquetes, PIX, pagamentos, status/stories.
 *
 * @module send
 */

import type { HttpClient } from '../http-client'
import type {
  SendTextRequest,
  SendMessageResponse,
  SendLinkRequest,
  SendMediaRequest,
  SendImageRequest,
  SendAudioRequest,
  SendVideoRequest,
  SendDocumentRequest,
  SendFileRequest,
  SendFile64Request,
  SendStickerRequest,
  SendPttRequest,
  SendGifRequest,
  SendContactRequest,
  SendLocationRequest,
  SendButtonsRequest,
  SendListRequest,
  SendPollRequest,
  SendReactionRequest,
  SendTemplateRequest,
  SendStatusRequest,
  SendCarouselRequest,
  SendMenuRequest,
  SendLocationButtonRequest,
  SendRequestPaymentRequest,
  SendPixButtonRequest,
} from '../types'

export class SendModule {
  constructor(private readonly http: HttpClient) {}

  // ---------------------------------------------------------------------------
  // Texto
  // ---------------------------------------------------------------------------

  /** Envia mensagem de texto. */
  async text(instanceToken: string, data: SendTextRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/text',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia mensagem com preview de link. */
  async link(instanceToken: string, data: SendLinkRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/link',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Mídia
  // ---------------------------------------------------------------------------

  /** Envia mídia genérica (v2: POST /send/media). */
  async media(instanceToken: string, data: SendMediaRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia imagem. Internamente usa /send/media na v2. */
  async image(instanceToken: string, data: SendImageRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      { ...data, type: 'image' } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia áudio. */
  async audio(instanceToken: string, data: SendAudioRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      { ...data, type: 'audio' } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia vídeo. */
  async video(instanceToken: string, data: SendVideoRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      { ...data, type: 'video' } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia documento. */
  async document(instanceToken: string, data: SendDocumentRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      { ...data, type: 'document' } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia arquivo genérico. */
  async file(instanceToken: string, data: SendFileRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      { ...data, type: 'document' } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia arquivo codificado em Base64. */
  async file64(instanceToken: string, data: SendFile64Request): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia sticker. */
  async sticker(instanceToken: string, data: SendStickerRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      { ...data, type: 'sticker' } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia áudio como mensagem de voz (Push-to-Talk). */
  async ptt(instanceToken: string, data: SendPttRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      { ...data, type: 'ptt' } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia GIF animado. */
  async gif(instanceToken: string, data: SendGifRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/media',
      { ...data, type: 'gif' } as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Contato & Localização
  // ---------------------------------------------------------------------------

  /** Envia contato (vCard). */
  async contact(instanceToken: string, data: SendContactRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/contact',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia localização com coordenadas GPS. */
  async location(instanceToken: string, data: SendLocationRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/location',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Interativos
  // ---------------------------------------------------------------------------

  /** Envia menu interativo (v2: substitui buttons e list). POST /send/menu */
  async menu(instanceToken: string, data: SendMenuRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/menu',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** @deprecated Use `menu()` na v2 */
  async buttons(instanceToken: string, data: SendButtonsRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/menu',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** @deprecated Use `menu()` na v2 */
  async list(instanceToken: string, data: SendListRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/menu',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia enquete (poll). */
  async poll(instanceToken: string, data: SendPollRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/poll',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** @deprecated Use `client.message.react()` na v2 */
  async reaction(instanceToken: string, data: SendReactionRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/message/react',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia carrossel de cards. v2: POST /send/carousel */
  async carousel(instanceToken: string, data: SendCarouselRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/carousel',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia botão de localização. v2: POST /send/location-button */
  async locationButton(instanceToken: string, data: SendLocationButtonRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/location-button',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia solicitação de pagamento. v2: POST /send/request-payment */
  async requestPayment(instanceToken: string, data: SendRequestPaymentRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/request-payment',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Envia botão PIX. v2: POST /send/pix-button */
  async pixButton(instanceToken: string, data: SendPixButtonRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/pix-button',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Templates & Status
  // ---------------------------------------------------------------------------

  /** Envia template de mensagem WhatsApp Business. */
  async template(instanceToken: string, data: SendTemplateRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/template',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Publica no Status/Stories do WhatsApp. */
  async status(instanceToken: string, data: SendStatusRequest): Promise<SendMessageResponse> {
    return this.http.post<SendMessageResponse>(
      '/send/status',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
