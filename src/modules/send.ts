/**
 * UAZAPI SDK - Send Module
 *
 * Envio de mensagens: texto, mídia, contato, localização, menus, carrossel, status, pagamentos, PIX e eventos.
 *
 * @module send
 */

import type { HttpClient } from '../http-client'
import type {
  SendTextRequest,
  SendTextResponse,
  SendMediaRequest,
  SendMediaResponse,
  SendContactRequest,
  SendContactResponse,
  SendLocationRequest,
  SendLocationResponse,
  SendStatusRequest,
  SendStatusResponse,
  SendMenuRequest,
  SendMenuResponse,
  SendCarouselRequest,
  SendCarouselResponse,
  SendLocationButtonRequest,
  SendLocationButtonResponse,
  SendRequestPaymentRequest,
  SendRequestPaymentResponse,
  UpdatePaymentStatusRequest,
  UpdatePaymentStatusResponse,
  SendPixButtonRequest,
  SendPixButtonResponse,
  SendEventRequest,
  SendEventResponse,
} from '../generated/aliases'

export class SendModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Enviar mensagem de texto.
   *
   * Envia uma mensagem de texto para um contato, grupo ou canal/newsletter.
   *
   * `POST /send/text` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendText.md
   */
  async text(instanceToken: string, data: SendTextRequest): Promise<SendTextResponse> {
    return this.http.post<SendTextResponse>('/send/text', data, { authType: 'instance', instanceToken })
  }

  /**
   * Enviar mídia (imagem, vídeo, áudio ou documento)
   *
   * Envia diferentes tipos de mídia para um contato, grupo ou canal/newsletter. Suporta URLs ou arquivos base64.
   *
   * `POST /send/media` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendMedia.md
   */
  async media(instanceToken: string, data: SendMediaRequest): Promise<SendMediaResponse> {
    return this.http.post<SendMediaResponse>('/send/media', data, { authType: 'instance', instanceToken })
  }

  /**
   * Enviar cartão de contato (vCard)
   *
   * Envia um cartão de contato (vCard) para um contato ou grupo.
   *
   * `POST /send/contact` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendContact.md
   */
  async contact(instanceToken: string, data: SendContactRequest): Promise<SendContactResponse> {
    return this.http.post<SendContactResponse>('/send/contact', data, { authType: 'instance', instanceToken })
  }

  /**
   * Enviar localização geográfica.
   *
   * Envia uma localização geográfica para um contato ou grupo.
   *
   * `POST /send/location` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendLocation.md
   */
  async location(instanceToken: string, data: SendLocationRequest): Promise<SendLocationResponse> {
    return this.http.post<SendLocationResponse>('/send/location', data, { authType: 'instance', instanceToken })
  }

  /**
   * Enviar status (stories)
   *
   * Envia um status do WhatsApp com suporte para texto, imagem, vídeo e áudio.
   *
   * `POST /send/status` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendStatus.md
   */
  async status(instanceToken: string, data: SendStatusRequest): Promise<SendStatusResponse> {
    return this.http.post<SendStatusResponse>('/send/status', data, { authType: 'instance', instanceToken })
  }

  /**
   * Enviar menu interativo (botões, carrossel, lista ou enquete)
   *
   * Este endpoint oferece uma interface unificada para envio de quatro tipos principais de mensagens interativas: - Botões: Para ações rápidas e diretas - Carrossel de botões: Para uma lista horizontal de botões com imagens - Listas: Para menus organizados em seções - Enquetes: Para coleta de opiniões e votações
   *
   * `POST /send/menu` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendMenu.md
   */
  async menu(instanceToken: string, data: SendMenuRequest): Promise<SendMenuResponse> {
    return this.http.post<SendMenuResponse>('/send/menu', data, { authType: 'instance', instanceToken })
  }

  /**
   * Enviar carrossel de mídia com botões.
   *
   * Este endpoint permite enviar um carrossel com imagens e botões interativos. Funciona de maneira igual ao endpoint `/send/menu` com type: carousel, porém usando outro formato de payload.
   *
   * `POST /send/carousel` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendCarousel.md
   */
  async carousel(instanceToken: string, data: SendCarouselRequest): Promise<SendCarouselResponse> {
    return this.http.post<SendCarouselResponse>('/send/carousel', data, { authType: 'instance', instanceToken })
  }

  /**
   * Solicitar localização do usuário.
   *
   * Este endpoint envia uma mensagem com um botão que solicita a localização do usuário. Quando o usuário clica no botão, o WhatsApp abre a interface para compartilhar a localização atual.
   *
   * `POST /send/location-button` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendLocationButton.md
   */
  async locationButton(instanceToken: string, data: SendLocationButtonRequest): Promise<SendLocationButtonResponse> {
    return this.http.post<SendLocationButtonResponse>('/send/location-button', data, { authType: 'instance', instanceToken })
  }

  /**
   * Solicitar pagamento.
   *
   * Envia uma solicitação de pagamento com o botão nativo **"Revisar e pagar"** do WhatsApp. O fluxo suporta PIX (estático, dinâmico ou desabilitado), boleto, link de pagamento e cartão, combinando tudo em uma única mensagem interativa.
   *
   * `POST /send/request-payment` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendRequestPayment.md
   */
  async requestPayment(instanceToken: string, data: SendRequestPaymentRequest): Promise<SendRequestPaymentResponse> {
    return this.http.post<SendRequestPaymentResponse>('/send/request-payment', data, { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar pagamento e pedido.
   *
   * Envia ao cliente uma atualização de um pedido originado por `POST /send/request-payment`. No campo `id`, envie o `id` ou o `messageid` retornado pela solicitação. `paid` é opcional: quando omitido, somente o estado do pedido é enviado. `note` aparece na atualização do pedido.
   *
   * `POST /message/payment/status` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updatePaymentStatus.md
   */
  async updatePaymentStatus(instanceToken: string, data: UpdatePaymentStatusRequest): Promise<UpdatePaymentStatusResponse> {
    return this.http.post<UpdatePaymentStatusResponse>('/message/payment/status', data, { authType: 'instance', instanceToken })
  }

  /**
   * Enviar botão PIX.
   *
   * Envia um botão nativo do WhatsApp que abre para pagamento PIX com a chave informada. O usuário visualiza o detalhe do recebedor, nome e chave.
   *
   * `POST /send/pix-button` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendPixButton.md
   */
  async pixButton(instanceToken: string, data: SendPixButtonRequest): Promise<SendPixButtonResponse> {
    return this.http.post<SendPixButtonResponse>('/send/pix-button', data, { authType: 'instance', instanceToken })
  }

  /**
   * Enviar evento.
   *
   * Envia um convite de evento para um contato ou grupo. Informe `startTime` em segundos ou milissegundos Unix; `endTime` é opcional. Uma resposta do convidado chega como mensagem do tipo `EventResponseMessage`, com a escolha em `vote`.
   *
   * `POST /send/event` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/sendEvent.md
   */
  async event(instanceToken: string, data: SendEventRequest): Promise<SendEventResponse> {
    return this.http.post<SendEventResponse>('/send/event', data, { authType: 'instance', instanceToken })
  }

  // ---------------------------------------------------------------------------
  // Atalhos
  // ---------------------------------------------------------------------------

  /** Envia imagem. Atalho para `media()` com `type: 'image'`. */
  async image(instanceToken: string, data: Omit<SendMediaRequest, 'type'>): Promise<SendMediaResponse> {
    return this.media(instanceToken, { ...data, type: 'image' })
  }

  /** Envia vídeo. Atalho para `media()` com `type: 'video'`. */
  async video(instanceToken: string, data: Omit<SendMediaRequest, 'type'>): Promise<SendMediaResponse> {
    return this.media(instanceToken, { ...data, type: 'video' })
  }

  /** Envia áudio comum. Atalho para `media()` com `type: 'audio'`. */
  async audio(instanceToken: string, data: Omit<SendMediaRequest, 'type'>): Promise<SendMediaResponse> {
    return this.media(instanceToken, { ...data, type: 'audio' })
  }

  /** Envia áudio como mensagem de voz (PTT). Atalho para `media()` com `type: 'ptt'`. */
  async ptt(instanceToken: string, data: Omit<SendMediaRequest, 'type'>): Promise<SendMediaResponse> {
    return this.media(instanceToken, { ...data, type: 'ptt' })
  }

  /** Envia documento. Atalho para `media()` com `type: 'document'`. */
  async document(instanceToken: string, data: Omit<SendMediaRequest, 'type'>): Promise<SendMediaResponse> {
    return this.media(instanceToken, { ...data, type: 'document' })
  }

  /** Envia figurinha (sticker). Atalho para `media()` com `type: 'sticker'`. */
  async sticker(instanceToken: string, data: Omit<SendMediaRequest, 'type'>): Promise<SendMediaResponse> {
    return this.media(instanceToken, { ...data, type: 'sticker' })
  }

  /** Envia vídeo circular (PTV). Atalho para `media()` com `type: 'ptv'`. */
  async ptv(instanceToken: string, data: Omit<SendMediaRequest, 'type'>): Promise<SendMediaResponse> {
    return this.media(instanceToken, { ...data, type: 'ptv' })
  }

  /** Envia menu de botões. Atalho para `menu()` com `type: 'button'`. */
  async buttons(instanceToken: string, data: Omit<SendMenuRequest, 'type'>): Promise<SendMenuResponse> {
    return this.menu(instanceToken, { ...data, type: 'button' })
  }

  /** Envia menu de lista. Atalho para `menu()` com `type: 'list'`. */
  async list(instanceToken: string, data: Omit<SendMenuRequest, 'type'>): Promise<SendMenuResponse> {
    return this.menu(instanceToken, { ...data, type: 'list' })
  }

  /** Envia enquete. Atalho para `menu()` com `type: 'poll'`. */
  async poll(instanceToken: string, data: Omit<SendMenuRequest, 'type'>): Promise<SendMenuResponse> {
    return this.menu(instanceToken, { ...data, type: 'poll' })
  }
}
