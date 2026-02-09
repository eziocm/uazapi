/**
 * UAZAPI SDK - Main Client
 *
 * Cliente principal que agrega todos os módulos do SDK.
 * Ponto de entrada único para interagir com a API UAZAPI.
 *
 * @example
 * ```typescript
 * import { UazapiClient } from '@eziocm/uazapi'
 *
 * const client = new UazapiClient({
 *   baseUrl: 'https://sua-instancia.uazapi.com',
 *   adminToken: 'seu-admin-token',
 * })
 *
 * await client.send.text('instance-token', {
 *   number: '5511999999999',
 *   text: 'Olá!',
 * })
 * ```
 */

import type { UazapiClientConfig } from './types'
import { HttpClient } from './http-client'
import {
  InstanceModule,
  SendModule,
  MessageModule,
  ContactModule,
  GroupModule,
  ChatModule,
  WebhookModule,
  LabelModule,
  CampaignModule,
  ChatbotModule,
  ProxyModule,
  ProfileModule,
  BusinessModule,
  CallModule,
  QuickReplyModule,
  ChatwootModule,
} from './modules'

/**
 * Cliente principal UAZAPI.
 *
 * Agrega todos os módulos da API em uma interface única e organizada.
 */
export class UazapiClient {
  private readonly http: HttpClient

  /** Gerenciamento de instâncias WhatsApp */
  public readonly instance: InstanceModule
  /** Envio de mensagens (texto, mídia, interativos) */
  public readonly send: SendModule
  /** Operações em mensagens (download, transcrição, edição) */
  public readonly message: MessageModule
  /** Gerenciamento de contatos */
  public readonly contact: ContactModule
  /** Gerenciamento de grupos e comunidades */
  public readonly group: GroupModule
  /** Operações em chats/conversas */
  public readonly chat: ChatModule
  /** Configuração de webhooks */
  public readonly webhook: WebhookModule
  /** Gerenciamento de labels/etiquetas */
  public readonly label: LabelModule
  /** Campanhas de envio em massa */
  public readonly campaign: CampaignModule
  /** Chatbot IA com agentes, triggers, conhecimento e funções */
  public readonly chatbot: ChatbotModule
  /** Configuração de proxy */
  public readonly proxy: ProxyModule
  /** Gerenciamento de perfil WhatsApp */
  public readonly profile: ProfileModule
  /** Perfil comercial e catálogo WhatsApp Business */
  public readonly business: BusinessModule
  /** Chamadas de voz */
  public readonly call: CallModule
  /** Respostas rápidas */
  public readonly quickReply: QuickReplyModule
  /** Integração Chatwoot */
  public readonly chatwoot: ChatwootModule

  constructor(config: UazapiClientConfig) {
    this.http = new HttpClient(config)

    this.instance = new InstanceModule(this.http)
    this.send = new SendModule(this.http)
    this.message = new MessageModule(this.http)
    this.contact = new ContactModule(this.http)
    this.group = new GroupModule(this.http)
    this.chat = new ChatModule(this.http)
    this.webhook = new WebhookModule(this.http)
    this.label = new LabelModule(this.http)
    this.campaign = new CampaignModule(this.http)
    this.chatbot = new ChatbotModule(this.http)
    this.proxy = new ProxyModule(this.http)
    this.profile = new ProfileModule(this.http)
    this.business = new BusinessModule(this.http)
    this.call = new CallModule(this.http)
    this.quickReply = new QuickReplyModule(this.http)
    this.chatwoot = new ChatwootModule(this.http)
  }
}
