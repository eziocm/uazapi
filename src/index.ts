/**
 * UAZAPI SDK - WhatsApp API Client
 *
 * Pacote independente e completo para interagir com a API UAZAPI v2.
 * Cobre todos os 103 endpoints: instâncias, mensagens, contatos, grupos,
 * chats, webhooks, labels, campanhas, chatbot IA, proxy, perfil,
 * business, chamadas, respostas rápidas, chatwoot e comunidades.
 *
 * @packageDocumentation
 *
 * @example Uso básico
 * ```typescript
 * import { UazapiClient } from '@eziocm/uazapi'
 *
 * const client = new UazapiClient({
 *   baseUrl: process.env.UAZAPI_URL!,
 *   adminToken: process.env.UAZAPI_ADMIN_TOKEN,
 * })
 *
 * await client.send.text('instance-token', {
 *   number: '5511999999999',
 *   text: 'Olá!',
 * })
 * ```
 */

// Main client
export { UazapiClient } from './uazapi-client'

// HTTP client & error
export { HttpClient, UazapiError } from './http-client'
export type { HttpMethod, RequestOptions } from './http-client'

// All types
export type {
  // Config
  UazapiClientConfig,
  AuthType,
  UazapiResponse,
  UazapiErrorResponse,

  // Instance
  InstanceConnectionStatus,
  PresenceType,
  InstanceData,
  CreateInstanceRequest,
  CreateInstanceResponse,
  ListInstancesResponse,
  InstanceStatusResponse,
  ConnectInstanceRequest,
  ConnectInstanceResponse,
  SetPresenceRequest,
  UpdateProfileRequest,
  RenameInstanceRequest,
  UpdateInstanceNameRequest,
  UpdateChatbotSettingsRequest,

  // Send - Text
  SendTextRequest,
  SendMessageResponse,
  SendLinkRequest,

  // Send - Media
  SendMediaRequest,
  MediaType,
  SendImageRequest,
  SendAudioRequest,
  SendVideoRequest,
  SendDocumentRequest,
  SendFileRequest,
  SendFile64Request,
  SendStickerRequest,
  SendPttRequest,
  SendGifRequest,

  // Send - Contact & Location
  SendContactRequest,
  ContactData,
  SendLocationRequest,

  // Send - Interactive
  MessageButton,
  SendButtonsRequest,
  ListSection,
  ListRow,
  SendListRequest,
  PollOption,
  SendPollRequest,
  SendReactionRequest,
  SendTemplateRequest,
  SendStatusRequest,
  SendCarouselRequest,
  CarouselCard,
  SendMenuRequest,
  SendLocationButtonRequest,
  SendRequestPaymentRequest,
  SendPixButtonRequest,

  // Message Operations
  DownloadMessageRequest,
  DownloadMessageResponse,
  EditMessageRequest,
  DeleteMessageRequest,
  ReadMessageRequest,
  MessageOperationResponse,
  MessagePresenceRequest,
  ChatPresenceType,
  FindMessagesRequest,
  MessageReactRequest,
  MarkReadRequest,

  // Contact
  ContactInfo,
  CheckNumberRequest,
  CheckNumberResponse,
  BlockContactRequest,
  RemoveContactRequest,
  ChatCheckRequest,
  ChatDetailsRequest,
  ChatBlockRequest,
  ContactsListRequest,

  // Group
  GroupInfo,
  GroupParticipant,
  CreateGroupRequest,
  CreateGroupResponse,
  GetGroupInfoRequest,
  UpdateGroupRequest,
  GroupParticipantsRequest,
  LeaveGroupRequest,
  GetInviteLinkRequest,
  GetInviteLinkResponse,
  SetGroupPhotoRequest,
  ParticipantAction,
  UpdateParticipantsRequest,
  UpdateGroupNameRequest,
  UpdateGroupDescriptionRequest,
  UpdateGroupImageRequest,
  InviteInfoRequest,
  JoinGroupRequest,
  UpdateAnnounceRequest,
  UpdateLockedRequest,
  ResetInviteCodeRequest,

  // Community
  CreateCommunityRequest,
  EditCommunityGroupsRequest,

  // Chat
  ChatData,
  ChatActionRequest,
  SearchChatsRequest,
  ChatFindRequest,
  ChatLabelsRequest,
  EditLeadRequest,

  // Webhook
  WebhookEventType,
  SetWebhookRequest,
  GetWebhookResponse,

  // Webhook Payloads (recebidos)
  WebhookPayloadEventType,
  MessageType,
  MessageMediaType,
  AudioContent,
  WebhookMessage,
  WebhookChat,
  WebhookPayload,

  // Label
  LabelData,
  ManageLabelRequest,
  EditLabelRequest,

  // Campaign/Sender
  CampaignData,
  CampaignStatus,
  CreateCampaignRequest,
  CreateAdvancedCampaignRequest,
  CampaignActionRequest,
  CampaignMessage,
  SenderRequest,
  SenderActionRequest,

  // Chatbot
  ChatbotConfig,
  SetChatbotConfigRequest,
  ChatbotAgent,
  CreateChatbotAgentRequest,
  KnowledgeBase,
  CreateKnowledgeBaseRequest,
  ChatbotTrigger,
  EditTriggerRequest,
  ChatbotFunction,
  EditFunctionRequest,

  // Proxy
  ProxyConfig,
  SetProxyRequest,

  // Profile
  SetProfileNameRequest,
  SetProfileImageRequest,

  // Business
  BusinessProfile,
  BusinessCategory,
  GetBusinessProfileRequest,
  UpdateBusinessProfileRequest,
  CatalogProduct,
  CatalogListRequest,
  CatalogInfoRequest,
  CatalogDeleteRequest,
  CatalogVisibilityRequest,

  // Call
  MakeCallRequest,
  RejectCallRequest,

  // QuickReply
  QuickReply,
  EditQuickReplyRequest,

  // CRM
  UpdateFieldsMapRequest,

  // Chatwoot
  ChatwootConfig,
  UpdateChatwootConfigRequest,
} from './types'

// Module classes (para uso avançado / extensão)
export {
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

// =============================================================================
// Factory Functions & Default Instance
// =============================================================================

import { UazapiClient } from './uazapi-client'
import type { UazapiClientConfig } from './types'

/**
 * Cria uma nova instância do cliente UAZAPI.
 */
export function createUazapiClient(config?: Partial<UazapiClientConfig>): UazapiClient {
  return new UazapiClient({
    baseUrl: config?.baseUrl || process.env.UAZAPI_URL || 'https://[SERVER].uazapi.com',
    adminToken: config?.adminToken || process.env.UAZAPI_ADMIN_TOKEN || '',
    openaiApiKey: config?.openaiApiKey || process.env.OPENAI_API_KEY || '',
    timeout: config?.timeout ?? 30_000,
    headers: config?.headers,
  })
}

/**
 * Instância singleton do cliente UAZAPI.
 * Pré-configurada com variáveis de ambiente.
 */
export const uazapiClient = createUazapiClient()

// =============================================================================
// Legacy Compatibility Exports
// =============================================================================

/**
 * @deprecated Use `UazapiError` ao invés de `UAZAPIError`
 */
export { UazapiError as UAZAPIError } from './http-client'
