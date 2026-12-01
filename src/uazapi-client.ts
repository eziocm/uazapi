/**
 * UAZAPI SDK - Main Client
 *
 * Cliente principal que agrega todos os módulos do SDK.
 * Ponto de entrada único para interagir com a API UAZAPI v3.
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
  AdminModule,
  InstanceModule,
  ProxyModule,
  ProfileModule,
  SendModule,
  MessageModule,
  GroupModule,
  NewsletterModule,
  WebhookModule,
  SseModule,
  CampaignModule,
  ChatModule,
  ContactModule,
  LeadModule,
  LabelModule,
  CallModule,
  ChatwootModule,
  BusinessModule,
  QuickReplyModule,
} from './modules'

/**
 * Cliente principal UAZAPI.
 *
 * Agrega todos os módulos da API em uma interface única e organizada.
 */
export class UazapiClient {
  /** Cliente HTTP subjacente (para chamadas não cobertas pelos módulos) */
  public readonly http: HttpClient

  /** Administração do servidor (status, restart, admin token) */
  public readonly admin: AdminModule
  /** Ciclo de vida das instâncias WhatsApp */
  public readonly instance: InstanceModule
  /** Proxy da instância e regiões do proxy gerenciado */
  public readonly proxy: ProxyModule
  /** Nome e imagem do perfil */
  public readonly profile: ProfileModule
  /** Envio de mensagens (texto, mídia, interativos, pagamentos) */
  public readonly send: SendModule
  /** Ações em mensagens (download, busca, edição, reação, fila async) */
  public readonly message: MessageModule
  /** Grupos e comunidades */
  public readonly group: GroupModule
  /** Canais / newsletters */
  public readonly newsletter: NewsletterModule
  /** Webhook da instância e webhook global */
  public readonly webhook: WebhookModule
  /** Eventos em tempo real via Server-Sent Events */
  public readonly sse: SseModule
  /** Envio em massa (sender) */
  public readonly campaign: CampaignModule
  /** Operações em conversas */
  public readonly chat: ChatModule
  /** Contatos, verificação de números e bloqueios */
  public readonly contact: ContactModule
  /** CRM: leads e tags de lead */
  public readonly lead: LeadModule
  /** Etiquetas */
  public readonly label: LabelModule
  /** Chamadas de voz */
  public readonly call: CallModule
  /** Integração Chatwoot */
  public readonly chatwoot: ChatwootModule
  /** Perfil comercial, catálogo e coleções */
  public readonly business: BusinessModule
  /** Respostas rápidas */
  public readonly quickReply: QuickReplyModule

  constructor(config: UazapiClientConfig) {
    this.http = new HttpClient(config)

    this.admin = new AdminModule(this.http)
    this.instance = new InstanceModule(this.http)
    this.proxy = new ProxyModule(this.http)
    this.profile = new ProfileModule(this.http)
    this.send = new SendModule(this.http)
    this.message = new MessageModule(this.http)
    this.group = new GroupModule(this.http)
    this.newsletter = new NewsletterModule(this.http)
    this.webhook = new WebhookModule(this.http)
    this.sse = new SseModule(this.http)
    this.campaign = new CampaignModule(this.http)
    this.chat = new ChatModule(this.http)
    this.contact = new ContactModule(this.http)
    this.lead = new LeadModule(this.http)
    this.label = new LabelModule(this.http)
    this.call = new CallModule(this.http)
    this.chatwoot = new ChatwootModule(this.http)
    this.business = new BusinessModule(this.http)
    this.quickReply = new QuickReplyModule(this.http)
  }
}
