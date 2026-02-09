/**
 * UAZAPI SDK - Type Definitions
 *
 * Tipagem completa para todos os endpoints da UAZAPI WhatsApp API.
 * Organizado por domínio: Instance, Message, Send, Contact, Group, Chat, Webhook, Label, Campaign, Chatbot.
 */

// =============================================================================
// Configuração do Cliente
// =============================================================================

/** Opções de configuração do cliente UAZAPI */
export interface UazapiClientConfig {
  /** URL base da API (ex: https://sua-instancia.uazapi.com) */
  baseUrl: string
  /** Token de administrador para operações admin (header: admintoken) */
  adminToken?: string
  /** Chave da OpenAI para transcrição de áudio */
  openaiApiKey?: string
  /** Timeout em ms para requisições (padrão: 30000) */
  timeout?: number
  /** Headers adicionais para todas as requisições */
  headers?: Record<string, string>
}

/** Tipo de autenticação por endpoint */
export type AuthType = 'admin' | 'instance'

// =============================================================================
// Respostas Base
// =============================================================================

/** Resposta genérica da API */
export interface UazapiResponse<T = unknown> {
  success?: boolean
  data?: T
  message?: string
  error?: string
}

/** Erro da API com detalhes */
export interface UazapiErrorResponse {
  statusCode: number
  message: string
  error?: string
  response?: unknown
}

// =============================================================================
// Instance Types
// =============================================================================

/** Status de conexão de uma instância */
export type InstanceConnectionStatus =
  | 'open'
  | 'close'
  | 'closed'
  | 'connecting'
  | 'connected'
  | 'disconnected'

/** Tipo de presença WhatsApp */
export type PresenceType = 'available' | 'unavailable'

/** Dados de uma instância retornada pela API */
export interface InstanceData {
  id: string
  token: string
  status: InstanceConnectionStatus
  paircode: string
  qrcode: string
  name: string
  profileName?: string
  profilePicUrl?: string
  isBusiness?: boolean
  plataform?: string
  systemName?: string
  owner?: string
  lastDisconnect?: string
  lastDisconnectReason?: string
  adminField01?: string
  openai_apikey?: string
  chatbot_enabled?: boolean
  chatbot_ignoreGroups?: boolean
  chatbot_stopConversation?: string
  chatbot_stopMinutes?: number
  created?: string
  updated?: string
  currentPresence?: string
}

/** Request: POST /instance/init */
export interface CreateInstanceRequest {
  /** Nome da instância */
  name: string
  /** Nome do sistema (identificador) */
  systemName?: string
}

/** Response: POST /instance/init */
export interface CreateInstanceResponse {
  instance: InstanceData
}

/** Response: GET /instance/all */
export type ListInstancesResponse = InstanceData[]

/** Response: GET /instance/status */
export interface InstanceStatusResponse {
  instance: {
    id: string
    name: string
    status: InstanceConnectionStatus
    adminField01: string
    apikey: string
  }
}

/** Request: POST /instance/connect */
export interface ConnectInstanceRequest {
  /** Número de telefone para gerar par code (se omitido, gera QR code) */
  phone?: string
}

/** Response: POST /instance/connect */
export interface ConnectInstanceResponse {
  success?: boolean
  code?: string
  qr?: string
  qrcode?: string | { base64: string }
  base64?: string
  pairingCode?: string
  instance?: InstanceData
}

/** Request: POST /instance/presence */
export interface SetPresenceRequest {
  /** Estado de presença */
  presence: PresenceType
}

/** Request: POST /instance/profile */
export interface UpdateProfileRequest {
  /** Nome de exibição */
  name?: string
  /** Status/about text */
  status?: string
}

/** Request: POST /instance/rename */
export interface RenameInstanceRequest {
  /** Novo nome da instância */
  name: string
}

// =============================================================================
// Send Types (Envio de Mensagens)
// =============================================================================

/** Request: POST /send/text */
export interface SendTextRequest {
  /** Número do destinatário (formato: 5511999999999 ou JID) */
  number: string
  /** Texto da mensagem */
  text: string
  /** Habilitar preview de link */
  linkPreview?: boolean
}

/** Response padrão de envio de mensagem */
export interface SendMessageResponse {
  messageid: string
  status: string
}

/** Request: POST /send/link */
export interface SendLinkRequest {
  /** Número do destinatário */
  number: string
  /** Texto da mensagem */
  text: string
  /** URL para preview */
  url: string
}

/** Request: POST /send/media (genérico) */
export interface SendMediaRequest {
  /** Número do destinatário */
  number: string
  /** Tipo de mídia */
  type: MediaType
  /** URL ou caminho do arquivo */
  file: string
  /** Legenda/texto da mídia */
  text?: string
}

/** Tipo de mídia suportada */
export type MediaType = 'image' | 'audio' | 'video' | 'document' | 'sticker' | 'ptt' | 'gif'

/** Request: POST /send/image */
export interface SendImageRequest {
  /** Número do destinatário */
  number: string
  /** Legenda da imagem */
  caption?: string
  /** URL ou caminho da imagem */
  path: string
}

/** Request: POST /send/audio */
export interface SendAudioRequest {
  /** Número do destinatário */
  number: string
  /** Legenda do áudio */
  caption?: string
  /** URL ou caminho do áudio */
  path: string
}

/** Request: POST /send/video */
export interface SendVideoRequest {
  /** Número do destinatário */
  number: string
  /** Legenda do vídeo */
  caption?: string
  /** URL ou caminho do vídeo */
  path: string
}

/** Request: POST /send/document */
export interface SendDocumentRequest {
  /** Número do destinatário */
  number: string
  /** Nome do arquivo */
  filename?: string
  /** URL ou caminho do documento */
  path: string
}

/** Request: POST /send/file */
export interface SendFileRequest {
  /** Número do destinatário */
  number: string
  /** Legenda do arquivo */
  caption?: string
  /** URL ou caminho do arquivo */
  path: string
}

/** Request: POST /send/file64 */
export interface SendFile64Request {
  /** Número do destinatário */
  number: string
  /** Conteúdo do arquivo em Base64 */
  file64: string
  /** Nome do arquivo com extensão */
  filename: string
}

/** Request: POST /send/sticker */
export interface SendStickerRequest {
  /** Número do destinatário */
  number: string
  /** URL ou caminho do sticker */
  sticker: string
}

/** Request: POST /send/ptt (Push-to-Talk / Voice Note) */
export interface SendPttRequest {
  /** Número do destinatário */
  number: string
  /** URL ou caminho do áudio */
  path: string
}

/** Request: POST /send/gif */
export interface SendGifRequest {
  /** Número do destinatário */
  number: string
  /** URL ou caminho do GIF */
  path: string
}

/** Request: POST /send/contact */
export interface SendContactRequest {
  /** Número do destinatário */
  number: string
  /** Dados do contato (vCard) */
  contact: string | ContactData
}

/** Dados de contato estruturados */
export interface ContactData {
  /** Nome completo */
  fullName: string
  /** Nome da organização */
  organization?: string
  /** Número de telefone */
  phoneNumber: string
}

/** Request: POST /send/location */
export interface SendLocationRequest {
  /** Número do destinatário */
  number: string
  /** Latitude */
  latitude: number
  /** Longitude */
  longitude: number
  /** Nome do local */
  name?: string
}

/** Botão de mensagem interativa */
export interface MessageButton {
  /** ID do botão */
  id: string
  /** Texto exibido no botão */
  text: string
}

/** Request: POST /send/buttons */
export interface SendButtonsRequest {
  /** Número do destinatário */
  number: string
  /** Texto da mensagem */
  message: string
  /** Lista de botões (máx 3) */
  buttons: MessageButton[]
}

/** Seção da lista interativa */
export interface ListSection {
  /** Título da seção */
  title: string
  /** Itens da seção */
  rows: ListRow[]
}

/** Item de uma seção de lista */
export interface ListRow {
  /** ID do item */
  id: string
  /** Título do item */
  title: string
  /** Descrição do item */
  description?: string
}

/** Request: POST /send/list */
export interface SendListRequest {
  /** Número do destinatário */
  number: string
  /** Texto da mensagem */
  message: string
  /** Texto do botão que abre a lista */
  buttonText?: string
  /** Seções da lista */
  list: ListSection[]
}

/** Opção de enquete */
export interface PollOption {
  /** Texto da opção */
  name: string
}

/** Request: POST /send/poll */
export interface SendPollRequest {
  /** Número do destinatário */
  number: string
  /** Pergunta da enquete */
  question: string
  /** Opções de resposta */
  options: PollOption[] | string[]
}

/** Request: POST /send/reaction */
export interface SendReactionRequest {
  /** Número do destinatário (chat) */
  number: string
  /** ID da mensagem a reagir */
  messageId: string
  /** Emoji da reação (vazio para remover) */
  emoji: string
}

/** Request: POST /send/template */
export interface SendTemplateRequest {
  /** Número do destinatário */
  number: string
  /** Dados do template */
  template: Record<string, unknown>
}

/** Request: POST /send/status (Stories) */
export interface SendStatusRequest {
  /** Conteúdo do status (texto ou mídia) */
  content: string
  /** Tipo do status */
  type?: 'text' | 'image' | 'video'
  /** Legenda (para mídia) */
  caption?: string
}

// =============================================================================
// Message Operations Types
// =============================================================================

/** Request: POST /message/download */
export interface DownloadMessageRequest {
  /** ID da mensagem */
  id: string
  /** Retornar conteúdo em base64 */
  return_base64?: boolean
  /** Gerar arquivo MP3 a partir do áudio */
  generate_mp3?: boolean
  /** Retornar link de download */
  return_link?: boolean
  /** Transcrever áudio usando OpenAI */
  transcribe?: boolean
  /** Chave da API OpenAI (obrigatória se transcribe=true) */
  openai_apikey?: string
}

/** Response: POST /message/download (com transcrição) */
export interface DownloadMessageResponse {
  messageid: string
  chatid: string
  /** Texto transcrito (quando transcribe=true) */
  transcription?: string
  /** URL de download (quando return_link=true) */
  url?: string
  /** Conteúdo base64 (quando return_base64=true) */
  base64?: string
  /** Informações de uso */
  usage?: {
    seconds: number
  }
}

/** Request: POST /message/edit */
export interface EditMessageRequest {
  /** ID da mensagem a editar */
  messageId: string
  /** Novo texto */
  text: string
}

/** Request: POST /message/delete */
export interface DeleteMessageRequest {
  /** ID da mensagem a deletar */
  messageId: string
}

/** Request: POST /message/read */
export interface ReadMessageRequest {
  /** ID da mensagem a marcar como lida */
  messageId: string
}

/** Response genérica para operações em mensagens */
export interface MessageOperationResponse {
  success: boolean
  messageid?: string
}

// =============================================================================
// Contact Types
// =============================================================================

/** Informações de contato */
export interface ContactInfo {
  /** JID do contato */
  jid: string
  /** Nome no WhatsApp */
  name?: string
  /** Nome curto */
  shortName?: string
  /** Nome no push notification */
  pushName?: string
  /** Número de telefone */
  phone?: string
  /** URL da foto de perfil */
  profilePicUrl?: string
  /** Se é conta business */
  isBusiness?: boolean
}

/** Request: POST /contact/checkNumber */
export interface CheckNumberRequest {
  /** Número de telefone para verificar */
  phone: string
}

/** Response: POST /contact/checkNumber */
export interface CheckNumberResponse {
  /** Se o número está registrado no WhatsApp */
  exists: boolean
  /** JID do número */
  jid?: string
  /** Número formatado */
  number?: string
}

/** Request: POST /contact/block ou /contact/unblock */
export interface BlockContactRequest {
  /** Número de telefone */
  phone: string
}

/** Request: POST /contact/remove */
export interface RemoveContactRequest {
  /** Número de telefone */
  phone: string
}

// =============================================================================
// Group Types
// =============================================================================

/** Dados de grupo WhatsApp */
export interface GroupInfo {
  /** JID do grupo */
  jid?: string
  /** Nome do grupo */
  Name: string
  /** Descrição do grupo */
  Description?: string
  /** Dono do grupo */
  Owner?: string
  /** Número de participantes */
  ParticipantCount?: number
  /** Lista de participantes */
  Participants?: GroupParticipant[]
  /** Data de criação */
  Created?: string
  /** Link de convite */
  InviteLink?: string
  /** URL da foto do grupo */
  ProfilePicUrl?: string
  /** Se é grupo de comunidade */
  IsCommunity?: boolean
  /** Se é anúncio (somente admins postam) */
  IsAnnounce?: boolean
}

/** Participante de um grupo */
export interface GroupParticipant {
  /** JID do participante */
  jid: string
  /** Se é admin */
  isAdmin: boolean
  /** Se é superadmin */
  isSuperAdmin?: boolean
}

/** Request: POST /group/create */
export interface CreateGroupRequest {
  /** Nome do grupo */
  name: string
  /** Lista de números dos participantes */
  participants: string[]
}

/** Response: POST /group/create */
export interface CreateGroupResponse {
  /** JID do grupo criado */
  groupjid: string
  /** Nome do grupo */
  name: string
}

/** Request: POST /group/info */
export interface GetGroupInfoRequest {
  /** JID do grupo */
  groupjid: string
}

/** Request: POST /group/update */
export interface UpdateGroupRequest {
  /** JID do grupo */
  groupjid: string
  /** Novo nome */
  name?: string
  /** Nova descrição */
  description?: string
}

/** Request: POST /group/add, /group/remove, /group/promote, /group/demote */
export interface GroupParticipantsRequest {
  /** JID do grupo */
  groupjid: string
  /** Lista de números dos participantes */
  participants: string[]
}

/** Request: POST /group/leave */
export interface LeaveGroupRequest {
  /** JID do grupo */
  groupjid: string
}

/** Request: POST /group/invite */
export interface GetInviteLinkRequest {
  /** JID do grupo */
  groupjid: string
}

/** Response: POST /group/invite */
export interface GetInviteLinkResponse {
  /** Link de convite */
  inviteLink: string
}

/** Request: POST /group/photo */
export interface SetGroupPhotoRequest {
  /** JID do grupo */
  groupjid: string
  /** URL ou base64 da foto */
  photo: string
}

// =============================================================================
// Chat Types
// =============================================================================

/** Dados de chat/conversa */
export interface ChatData {
  /** ID do chat */
  id: string
  /** Nome do contato/grupo */
  name?: string
  /** É grupo */
  isGroup?: boolean
  /** Última mensagem */
  lastMessage?: string
  /** Timestamp da última mensagem */
  lastMessageTimestamp?: number
  /** Mensagens não lidas */
  unreadCount?: number
  /** Chat arquivado */
  isArchived?: boolean
  /** Chat fixado */
  isPinned?: boolean
  /** Chat silenciado */
  isMuted?: boolean
}

/** Request: POST /chat/archive, /chat/unarchive, /chat/delete, /chat/pin, /chat/unpin, /chat/mute */
export interface ChatActionRequest {
  /** ID do chat */
  chatId: string
}

/** Request: POST /chat/search */
export interface SearchChatsRequest {
  /** Termo de busca */
  query?: string
  /** Filtrar por tipo */
  type?: 'all' | 'individual' | 'group'
}

// =============================================================================
// Webhook Types
// =============================================================================

/** Eventos de webhook suportados */
export type WebhookEventType =
  | 'messages'
  | 'connection'
  | 'message_status'
  | 'messages.upsert'
  | 'status'
  | 'qrcode'
  | 'call'

/** Request: POST /webhook */
export interface SetWebhookRequest {
  /** URL do webhook */
  url: string
  /** Eventos para receber */
  events?: WebhookEventType[]
  /** Adicionar eventos ao URL existente (ao invés de substituir) */
  addUrlEvents?: boolean
}

/** Response: GET /webhook */
export interface GetWebhookResponse {
  /** URL configurada */
  url?: string
  /** Eventos habilitados */
  events?: WebhookEventType[]
}

// =============================================================================
// Webhook Payload Types (recebidos nos webhooks)
// =============================================================================

/** Tipo de evento do webhook */
export type WebhookPayloadEventType = 'messages' | 'connection' | 'qrcode' | 'call'

/** Tipos de mensagem */
export type MessageType = 'text' | 'media' | 'reaction' | 'location' | 'contact'

/** Tipos de mídia de mensagem */
export type MessageMediaType = 'ptt' | 'audio' | 'image' | 'video' | 'document' | 'sticker'

/** Conteúdo de áudio na mensagem */
export interface AudioContent {
  URL: string
  mimetype: string
  fileSHA256: string
  fileLength: number
  seconds: number
  PTT: boolean
  mediaKey: string
  fileEncSHA256: string
  directPath: string
  mediaKeyTimestamp: number
  waveform?: string
  caption?: string
  contextInfo?: {
    entryPointConversionSource?: string
    entryPointConversionApp?: string
    entryPointConversionDelaySeconds?: number
  }
}

/** Mensagem recebida via webhook */
export interface WebhookMessage {
  buttonOrListid: string
  chatid: string
  content: AudioContent | string
  convertOptions: string
  edited: string
  fromMe: boolean
  groupName: string
  id: string
  isGroup: boolean
  mediaType: MessageMediaType | ''
  messageTimestamp: number
  messageType: string
  messageid: string
  owner: string
  quoted: string
  reaction: string
  sender: string
  senderName: string
  sender_lid: string
  sender_pn: string
  source: string
  status: string
  text: string
  track_id: string
  track_source: string
  type: MessageType
  vote: string
  wasSentByApi: boolean
}

/** Dados do chat no webhook */
export interface WebhookChat {
  id: string
  image: string
  imagePreview: string
  name: string
  owner: string
  phone: string
  wa_archived: boolean
  wa_chatid: string
  wa_contactName: string
  wa_ephemeralExpiration: number
  wa_fastid: string
  wa_isBlocked: boolean
  wa_isGroup: boolean
  wa_isGroup_admin: boolean
  wa_isGroup_announce: boolean
  wa_isGroup_community: boolean
  wa_isGroup_member: boolean
  wa_isPinned: boolean
  wa_label: string[]
  wa_lastMessageSender: string
  wa_lastMessageTextVote: string
  wa_lastMessageType: string
  wa_lastMsgTimestamp: number
  wa_muteEndTime: number
  wa_name: string
  wa_unreadCount: number
  // Lead fields
  lead_assignedAttendant_id: string
  lead_email: string
  lead_fullName: string
  lead_isTicketOpen: boolean
  lead_kanbanOrder: number
  lead_name: string
  lead_notes: string
  lead_personalid: string
  lead_status: string
  lead_tags: string[]
  // Custom lead fields (01-20)
  lead_field01: string
  lead_field02: string
  lead_field03: string
  lead_field04: string
  lead_field05: string
  lead_field06: string
  lead_field07: string
  lead_field08: string
  lead_field09: string
  lead_field10: string
  lead_field11: string
  lead_field12: string
  lead_field13: string
  lead_field14: string
  lead_field15: string
  lead_field16: string
  lead_field17: string
  lead_field18: string
  lead_field19: string
  lead_field20: string
  // Chatbot fields
  chatbot_agentResetMemoryAt: number
  chatbot_disableUntil: number
  chatbot_lastTriggerAt: number
  chatbot_lastTrigger_id: string
}

/** Payload completo do webhook */
export interface WebhookPayload {
  BaseUrl: string
  EventType: WebhookPayloadEventType
  chat: WebhookChat
  message: WebhookMessage
  owner: string
  token: string
}

// =============================================================================
// Label Types
// =============================================================================

/** Dados de label/etiqueta */
export interface LabelData {
  /** ID da label */
  id: string
  /** Nome da label */
  name: string
  /** Cor da label */
  color?: string
}

/** Request: POST /label/manage */
export interface ManageLabelRequest {
  /** ID do chat */
  chatId: string
  /** ID da label */
  labelId: string
  /** Ação: adicionar ou remover */
  action: 'add' | 'remove'
}

/** Request: POST /label/edit */
export interface EditLabelRequest {
  /** ID da label */
  labelId: string
  /** Novo nome */
  name?: string
  /** Nova cor */
  color?: string
}

// =============================================================================
// Campaign Types
// =============================================================================

/** Dados de campanha */
export interface CampaignData {
  /** ID da campanha */
  id: string
  /** Nome da campanha */
  name: string
  /** Status da campanha */
  status: CampaignStatus
  /** Total de mensagens */
  totalMessages?: number
  /** Mensagens enviadas */
  sentMessages?: number
  /** Mensagens com erro */
  failedMessages?: number
}

/** Status de campanha */
export type CampaignStatus = 'pending' | 'running' | 'paused' | 'completed' | 'stopped'

/** Request: POST /campaign/create */
export interface CreateCampaignRequest {
  /** Nome da campanha */
  name: string
  /** Lista de números */
  numbers: string[]
  /** Mensagem a enviar */
  message: string
  /** Intervalo mínimo entre mensagens (ms) */
  minDelay?: number
  /** Intervalo máximo entre mensagens (ms) */
  maxDelay?: number
}

/** Request: POST /campaign/create-advanced */
export interface CreateAdvancedCampaignRequest extends CreateCampaignRequest {
  /** Mensagens personalizadas por contato */
  personalizedMessages?: Record<string, string>
  /** Mídia para enviar junto */
  media?: {
    type: MediaType
    url: string
    caption?: string
  }
}

/** Request: POST /campaign/pause, /campaign/continue, /campaign/stop */
export interface CampaignActionRequest {
  /** ID da campanha */
  campaignId: string
}

/** Mensagens de uma campanha */
export interface CampaignMessage {
  /** Número do destinatário */
  number: string
  /** Status de envio */
  status: 'pending' | 'sent' | 'failed'
  /** Timestamp de envio */
  sentAt?: string
  /** Erro, se houver */
  error?: string
}

// =============================================================================
// Chatbot Types
// =============================================================================

/** Configuração do chatbot */
export interface ChatbotConfig {
  /** Chatbot habilitado */
  enabled: boolean
  /** Ignorar grupos */
  ignoreGroups?: boolean
  /** Frase para parar conversa */
  stopConversation?: string
  /** Minutos para parar */
  stopMinutes?: number
}

/** Request: POST /chatbot/config */
export interface SetChatbotConfigRequest {
  /** Chatbot habilitado */
  enabled: boolean
  /** Ignorar grupos */
  ignoreGroups?: boolean
  /** Frase para parar conversa */
  stopConversation?: string
  /** Minutos para parar */
  stopMinutes?: number
}

/** Dados de agente IA */
export interface ChatbotAgent {
  /** ID do agente */
  id: string
  /** Nome do agente */
  name: string
  /** Prompt do sistema */
  systemPrompt?: string
  /** Modelo utilizado */
  model?: string
}

/** Request: POST /chatbot/agent/create */
export interface CreateChatbotAgentRequest {
  /** Nome do agente */
  name: string
  /** Prompt do sistema */
  systemPrompt: string
  /** Modelo a utilizar */
  model?: string
  /** Chave da API OpenAI */
  openaiApiKey?: string
}

/** Dados de base de conhecimento */
export interface KnowledgeBase {
  /** ID da base */
  id: string
  /** Nome da base */
  name: string
  /** Descrição */
  description?: string
}

/** Request: POST /chatbot/knowledge/create */
export interface CreateKnowledgeBaseRequest {
  /** Nome da base */
  name: string
  /** Descrição */
  description?: string
  /** Conteúdo inicial */
  content?: string
}

// =============================================================================
// Trigger Types (Chatbot v2)
// =============================================================================

/** Dados de trigger do chatbot */
export interface ChatbotTrigger {
  id?: string
  name?: string
  type?: string
  config?: Record<string, unknown>
}

/** Request: POST /trigger/edit */
export interface EditTriggerRequest {
  id?: string
  name?: string
  type?: string
  [key: string]: unknown
}

// =============================================================================
// Function Types (Chatbot v2)
// =============================================================================

/** Dados de função API do chatbot */
export interface ChatbotFunction {
  id?: string
  name?: string
  description?: string
  url?: string
  method?: string
}

/** Request: POST /function/edit */
export interface EditFunctionRequest {
  id?: string
  name?: string
  description?: string
  url?: string
  method?: string
  [key: string]: unknown
}

// =============================================================================
// Proxy Types
// =============================================================================

/** Configuração de proxy */
export interface ProxyConfig {
  host?: string
  port?: number
  protocol?: string
  username?: string
  password?: string
}

/** Request: POST /instance/proxy */
export interface SetProxyRequest {
  host: string
  port: number
  protocol?: string
  username?: string
  password?: string
}

// =============================================================================
// Profile Types (v2)
// =============================================================================

/** Request: POST /profile/name */
export interface SetProfileNameRequest {
  name: string
}

/** Request: POST /profile/image */
export interface SetProfileImageRequest {
  image: string
}

// =============================================================================
// Business Types
// =============================================================================

/** Perfil comercial WhatsApp Business */
export interface BusinessProfile {
  name?: string
  description?: string
  address?: string
  email?: string
  website?: string[]
  category?: string
  businessHours?: Record<string, unknown>
}

/** Categoria de negócio */
export interface BusinessCategory {
  id: string
  name: string
}

/** Request: POST /business/get/profile */
export interface GetBusinessProfileRequest {
  number: string
}

/** Request: POST /business/update/profile */
export interface UpdateBusinessProfileRequest {
  description?: string
  address?: string
  email?: string
  website?: string[]
  category?: string
  [key: string]: unknown
}

/** Produto do catálogo */
export interface CatalogProduct {
  id: string
  name?: string
  description?: string
  price?: number
  currency?: string
  imageUrl?: string
  isHidden?: boolean
}

/** Request: POST /business/catalog/list */
export interface CatalogListRequest {
  number?: string
}

/** Request: POST /business/catalog/info */
export interface CatalogInfoRequest {
  productId: string
  number?: string
}

/** Request: POST /business/catalog/delete */
export interface CatalogDeleteRequest {
  productIds: string[]
}

/** Request: POST /business/catalog/show ou /business/catalog/hide */
export interface CatalogVisibilityRequest {
  productIds: string[]
}

// =============================================================================
// Call Types
// =============================================================================

/** Request: POST /call/make */
export interface MakeCallRequest {
  number: string
  duration?: number
}

/** Request: POST /call/reject */
export interface RejectCallRequest {
  callId: string
}

// =============================================================================
// QuickReply Types
// =============================================================================

/** Resposta rápida */
export interface QuickReply {
  id?: string
  shortcut?: string
  message?: string
}

/** Request: POST /quickreply/edit */
export interface EditQuickReplyRequest {
  id?: string
  shortcut?: string
  message?: string
  action?: 'create' | 'update' | 'delete'
  [key: string]: unknown
}

// =============================================================================
// CRM Types
// =============================================================================

/** Request: POST /instance/updateFieldsMap */
export interface UpdateFieldsMapRequest {
  fieldsMap: Record<string, string>
}

/** Request: POST /chat/editLead */
export interface EditLeadRequest {
  chatId: string
  lead_name?: string
  lead_fullName?: string
  lead_email?: string
  lead_personalid?: string
  lead_status?: string
  lead_notes?: string
  lead_tags?: string[]
  [key: string]: unknown
}

// =============================================================================
// Chatwoot Types
// =============================================================================

/** Configuração Chatwoot */
export interface ChatwootConfig {
  url?: string
  token?: string
  accountId?: string
  inboxId?: string
  enabled?: boolean
}

/** Request: PUT /chatwoot/config */
export interface UpdateChatwootConfigRequest {
  url?: string
  token?: string
  accountId?: string
  inboxId?: string
  enabled?: boolean
}

// =============================================================================
// Community Types
// =============================================================================

/** Request: POST /community/create */
export interface CreateCommunityRequest {
  name: string
  description?: string
  groups?: string[]
}

/** Request: POST /community/editgroups */
export interface EditCommunityGroupsRequest {
  communityJid: string
  addGroups?: string[]
  removeGroups?: string[]
}

// =============================================================================
// Send v2 Types (novos)
// =============================================================================

/** Card de carrossel */
export interface CarouselCard {
  imageUrl?: string
  title?: string
  description?: string
  buttons?: MessageButton[]
}

/** Request: POST /send/carousel */
export interface SendCarouselRequest {
  number: string
  cards: CarouselCard[]
}

/** Request: POST /send/menu */
export interface SendMenuRequest {
  number: string
  title?: string
  message: string
  buttonText?: string
  sections?: ListSection[]
  buttons?: MessageButton[]
}

/** Request: POST /send/location-button */
export interface SendLocationButtonRequest {
  number: string
  message: string
}

/** Request: POST /send/request-payment */
export interface SendRequestPaymentRequest {
  number: string
  amount: number
  currency?: string
  description?: string
}

/** Request: POST /send/pix-button */
export interface SendPixButtonRequest {
  number: string
  pixKey: string
  message?: string
  beneficiary?: string
}

// =============================================================================
// Message v2 Types (novos)
// =============================================================================

/** Tipo de presença no chat */
export type ChatPresenceType = 'composing' | 'recording' | 'paused'

/** Request: POST /message/presence */
export interface MessagePresenceRequest {
  chatId: string
  presence: ChatPresenceType
}

/** Request: POST /message/find */
export interface FindMessagesRequest {
  chatId: string
  limit?: number
  cursor?: string
}

/** Request: POST /message/react (v2) */
export interface MessageReactRequest {
  messageId: string
  emoji: string
}

/** Request: POST /message/markread (v2) */
export interface MarkReadRequest {
  messageId: string
}

// =============================================================================
// Group v2 Types (novos)
// =============================================================================

/** Ação para gerenciar participantes (v2 unificado) */
export type ParticipantAction = 'add' | 'remove' | 'promote' | 'demote'

/** Request: POST /group/updateParticipants */
export interface UpdateParticipantsRequest {
  groupjid: string
  action: ParticipantAction
  participants: string[]
}

/** Request: POST /group/updateName */
export interface UpdateGroupNameRequest {
  groupjid: string
  name: string
}

/** Request: POST /group/updateDescription */
export interface UpdateGroupDescriptionRequest {
  groupjid: string
  description: string
}

/** Request: POST /group/updateImage */
export interface UpdateGroupImageRequest {
  groupjid: string
  image: string
}

/** Request: POST /group/inviteInfo */
export interface InviteInfoRequest {
  inviteCode: string
}

/** Request: POST /group/join */
export interface JoinGroupRequest {
  inviteCode: string
}

/** Request: POST /group/updateAnnounce */
export interface UpdateAnnounceRequest {
  groupjid: string
  announce: boolean
}

/** Request: POST /group/updateLocked */
export interface UpdateLockedRequest {
  groupjid: string
  locked: boolean
}

/** Request: POST /group/resetInviteCode */
export interface ResetInviteCodeRequest {
  groupjid: string
}

// =============================================================================
// Chat v2 Types (novos)
// =============================================================================

/** Request: POST /chat/block */
export interface ChatBlockRequest {
  number: string
  action?: 'block' | 'unblock'
}

/** Request: POST /chat/check */
export interface ChatCheckRequest {
  phone: string
}

/** Request: POST /chat/details */
export interface ChatDetailsRequest {
  chatId: string
}

/** Request: POST /chat/find */
export interface ChatFindRequest {
  query?: string
  type?: 'all' | 'individual' | 'group'
}

/** Request: POST /chat/labels */
export interface ChatLabelsRequest {
  chatId: string
  labelId: string
  action: 'add' | 'remove'
}

/** Request: POST /contacts/list */
export interface ContactsListRequest {
  page?: number
  limit?: number
}

// =============================================================================
// Instance v2 Types (novos)
// =============================================================================

/** Request: POST /instance/updateInstanceName */
export interface UpdateInstanceNameRequest {
  name: string
}

/** Request: POST /instance/updatechatbotsettings */
export interface UpdateChatbotSettingsRequest {
  enabled?: boolean
  ignoreGroups?: boolean
  stopConversation?: string
  stopMinutes?: number
  [key: string]: unknown
}

// =============================================================================
// Campaign/Sender v2 Types
// =============================================================================

/** Request: POST /sender/create ou /sender/edit */
export interface SenderRequest {
  name?: string
  numbers?: string[]
  message?: string
  minDelay?: number
  maxDelay?: number
  [key: string]: unknown
}

/** Request: POST /sender/action */
export interface SenderActionRequest {
  senderId: string
}
