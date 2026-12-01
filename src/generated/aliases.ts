/**
 * ARQUIVO GERADO — não edite manualmente.
 * Fonte: OpenAPI uazapi 3.0.2 (scripts/generate-aliases.mjs)
 */

import type { components } from './openapi'
import type { RequestBody, ResponseBody, QueryParams, PathParams } from '../api-types'

// =============================================================================
// Schemas
// =============================================================================

/** Representa uma instância do WhatsApp */
export type Instance = components['schemas']['Instance']
/** Configuração completa de webhook com filtros e opções avançadas */
export type Webhook = components['schemas']['Webhook']
/** Como o destino está respondendo. Os tempos (`avgMs`, `p95Ms`, `avgQueueWaitMs`, `timeouts`, `sample`), `since` e `lastSuccessAt` contam desde o último reinício do servidor ou desde que o webhook foi salvo; `failCount`, `failingSince`, `lastError` e `autoDisabledAt` ficam guardados no banco. Salvar o webhook de novo (`POST`) zera tudo isto. */
export type WebhookHealth = components['schemas']['WebhookHealth']
/** Representa uma conversa/chamado no sistema */
export type Chat = components['schemas']['Chat']
/** Representa uma mensagem trocada no sistema */
export type Message = components['schemas']['Message']
/** Representa uma etiqueta/categoria no sistema */
export type Label = components['schemas']['Label']
/** Pasta para organização de campanhas de mensagens em massa */
export type MessageQueueFolder = components['schemas']['MessageQueueFolder']
/** Representa um grupo/conversa coletiva */
export type Group = components['schemas']['Group']
/** Participante de um grupo */
export type GroupParticipant = components['schemas']['GroupParticipant']
export type BusinessCatalogPage = components['schemas']['BusinessCatalogPage']
export type BusinessProduct = components['schemas']['BusinessProduct']
/** Tag de lead. Quando `kanban=true`, o registro também define uma coluna do Kanban da instância. */
export type LeadTag = components['schemas']['LeadTag']
/** Envelope comum de callHook. Campos específicos ficam na raiz e variam por evento. O token é sensível; não registre o payload completo. */
export type WebhookEvent = components['schemas']['WebhookEvent']
export type BusinessAddress = components['schemas']['BusinessAddress']
export type BusinessComplianceInfo = components['schemas']['BusinessComplianceInfo']
export type BusinessCollectionPage = components['schemas']['BusinessCollectionPage']
export type BusinessCollection = components['schemas']['BusinessCollection']
export type BusinessCollectionMutationResult = components['schemas']['BusinessCollectionMutationResult']
/** Confirmação de um participante numa mensagem de grupo. */
export type MessageReceipt = components['schemas']['MessageReceipt']
/** Erro padrão das rotas novas. `code` é estável e serve para tratar o erro no código; `error` é a mensagem para pessoas e pode mudar. */
export type ApiError = components['schemas']['ApiError']
/** Paginação por `limit`/`offset`. Para a próxima página, repita a chamada com `offset = nextOffset` enquanto `hasMore` for `true`. */
export type OffsetPagination = components['schemas']['OffsetPagination']
/** Mensagem guardada: `kind` mais o mesmo corpo do envio correspondente, sem `number` e sem campos de envio (`replyid`, `mentions`, `delay`, `readchat`, `readmessages`, `async`, `forward`, `track_source`, `track_id`). | kind | Corpo igual a | Observação | |---|---|---| | `text` | `text` | Aceita placeholders como `{{name}}`. | | `media` | [`/send/media`](/endpoint/post/send~media): `type`, `file`, `text`, `docName` | `type`: image, video, document, audio, ptt ou myaudio. `file` por URL fica como foi enviado; em base64, é guardado pela API (imagem 5 MB, áudio e vídeo 16 MB, documento 20 MB; 50 MB por instância). | | `contact` | [`/send/contact`](/endpoint/post/send~contact) | `fullName` e `phoneNumber` obrigatórios. | | `location` | [`/send/location`](/endpoint/post/send~location) | `latitude` e `longitude` obrigatórias. | | `menu` | [`/send/menu`](/endpoint/post/send~menu) | `type`: button, button_legacy, list ou poll (carrossel ainda não). A mídia do botão (`file`) só por URL. As opções precisam dar para enviar, senão `400`: enquete com pelo menos 2, lista com pelo menos um item (seção `[...]` não conta) e botões com pelo menos 1. | | `pix` | [`/send/pix-button`](/endpoint/post/send~pix-button) | `pixType` e `pixKey` obrigatórios. | */
export type QuickReplyMessage = components['schemas']['QuickReplyMessage']
export type QuickReplyItem = components['schemas']['QuickReplyItem']
/** Na criação, `shortCut` e `message` são obrigatórios. Na edição, só os campos enviados mudam; `message` substitui a mensagem inteira. */
export type QuickReplyItemInput = components['schemas']['QuickReplyItemInput']
export type QuickReplyItemList = components['schemas']['QuickReplyItemList']
/** Erro de autenticação, o mesmo de todas as rotas: `code` é o status HTTP. */
export type AuthError = components['schemas']['AuthError']

// =============================================================================
// Operações
// =============================================================================

// GET /status — Consultar status do servidor
export type GetServerStatusResponse = ResponseBody<'getServerStatus'>

// POST /instance/create — Criar Instancia
export type CreateInstanceRequest = RequestBody<'createInstance'>
export type CreateInstanceResponse = ResponseBody<'createInstance'>

// POST /instance/token/rotate — Rotacionar token da instância
export type RotateInstanceTokenRequest = RequestBody<'rotateInstanceToken'>
export type RotateInstanceTokenResponse = ResponseBody<'rotateInstanceToken'>

// GET /instance/all — Listar todas as instâncias
export type ListAllInstancesResponse = ResponseBody<'listAllInstances'>

// POST /instance/connect — Conectar instância ao WhatsApp
export type ConnectInstanceRequest = RequestBody<'connectInstance'>
export type ConnectInstanceResponse = ResponseBody<'connectInstance'>

// POST /instance/disconnect — Desconectar instância
export type DisconnectInstanceResponse = ResponseBody<'disconnectInstance'>

// POST /instance/reset — Reiniciar a conexão da instância
export type ResetInstanceResponse = ResponseBody<'resetInstance'>

// GET /instance/status — Verificar status da instância
export type GetInstanceStatusResponse = ResponseBody<'getInstanceStatus'>

// GET /instance/wa_messages_limits — Consultar limites atuais de novas conversas no WhatsApp
export type GetWAMessageLimitsResponse = ResponseBody<'getWAMessageLimits'>

// POST /instance/updateFieldsMap — Nomear campos personalizados de leads
export type UpdateFieldsMapRequest = RequestBody<'updateFieldsMap'>
export type UpdateFieldsMapResponse = ResponseBody<'updateFieldsMap'>

// POST /instance/updateInstanceName — Atualizar nome da instância
export type UpdateInstanceNameRequest = RequestBody<'updateInstanceName'>
export type UpdateInstanceNameResponse = ResponseBody<'updateInstanceName'>

// POST /instance/updateAdminFields — Atualizar campos administrativos
export type UpdateAdminFieldsRequest = RequestBody<'updateAdminFields'>
export type UpdateAdminFieldsResponse = ResponseBody<'updateAdminFields'>

// GET /instance/proxy — Obter configuração de proxy da instância
export type GetProxyConfigResponse = ResponseBody<'getProxyConfig'>

// POST /instance/proxy — Configurar ou alterar o proxy
export type UpdateProxyConfigRequest = RequestBody<'updateProxyConfig'>
export type UpdateProxyConfigResponse = ResponseBody<'updateProxyConfig'>

// GET /proxy-managed/countries — Proxy Interno - Listar países disponíveis
export type ListRegionCountriesResponse = ResponseBody<'listRegionCountries'>

// GET /proxy-managed/cities — Proxy Interno - Listar cidades disponíveis
export type ListRegionCitiesQuery = QueryParams<'listRegionCities'>
export type ListRegionCitiesResponse = ResponseBody<'listRegionCities'>

// POST /profile/name — Altera o nome do perfil do WhatsApp
export type UpdateProfileNameRequest = RequestBody<'updateProfileName'>
export type UpdateProfileNameResponse = ResponseBody<'updateProfileName'>

// POST /profile/image — Altera a imagem do perfil do WhatsApp
export type UpdateProfileImageRequest = RequestBody<'updateProfileImage'>
export type UpdateProfileImageResponse = ResponseBody<'updateProfileImage'>

// DELETE /instance — Deletar instância
export type DeleteInstanceResponse = ResponseBody<'deleteInstance'>

// GET /instance/privacy — Buscar configurações de privacidade
export type GetInstancePrivacyResponse = ResponseBody<'getInstancePrivacy'>

// POST /instance/privacy — Alterar configurações de privacidade
export type SetPrivacySettingRequest = RequestBody<'setPrivacySetting'>
export type SetPrivacySettingResponse = ResponseBody<'setPrivacySetting'>

// POST /instance/presence — Atualizar status de presença da instância
export type UpdateInstancePresenceRequest = RequestBody<'updateInstancePresence'>
export type UpdateInstancePresenceResponse = ResponseBody<'updateInstancePresence'>

// POST /send/text — Enviar mensagem de texto
export type SendTextRequest = RequestBody<'sendText'>
export type SendTextResponse = ResponseBody<'sendText'>

// POST /send/media — Enviar mídia (imagem, vídeo, áudio ou documento)
export type SendMediaRequest = RequestBody<'sendMedia'>
export type SendMediaResponse = ResponseBody<'sendMedia'>

// POST /send/contact — Enviar cartão de contato (vCard)
export type SendContactRequest = RequestBody<'sendContact'>
export type SendContactResponse = ResponseBody<'sendContact'>

// POST /send/location — Enviar localização geográfica
export type SendLocationRequest = RequestBody<'sendLocation'>
export type SendLocationResponse = ResponseBody<'sendLocation'>

// POST /message/presence — Enviar atualização de presença
export type SendPresenceRequest = RequestBody<'sendPresence'>
export type SendPresenceResponse = ResponseBody<'sendPresence'>

// POST /send/status — Enviar status (stories)
export type SendStatusRequest = RequestBody<'sendStatus'>
export type SendStatusResponse = ResponseBody<'sendStatus'>

// POST /send/menu — Enviar menu interativo (botões, carrossel, lista ou enquete)
export type SendMenuRequest = RequestBody<'sendMenu'>
export type SendMenuResponse = ResponseBody<'sendMenu'>

// POST /send/carousel — Enviar carrossel de mídia com botões
export type SendCarouselRequest = RequestBody<'sendCarousel'>
export type SendCarouselResponse = ResponseBody<'sendCarousel'>

// POST /send/location-button — Solicitar localização do usuário
export type SendLocationButtonRequest = RequestBody<'sendLocationButton'>
export type SendLocationButtonResponse = ResponseBody<'sendLocationButton'>

// POST /send/request-payment — Solicitar pagamento
export type SendRequestPaymentRequest = RequestBody<'sendRequestPayment'>
export type SendRequestPaymentResponse = ResponseBody<'sendRequestPayment'>

// POST /message/payment/status — Atualizar pagamento e pedido
export type UpdatePaymentStatusRequest = RequestBody<'updatePaymentStatus'>
export type UpdatePaymentStatusResponse = ResponseBody<'updatePaymentStatus'>

// POST /send/pix-button — Enviar botão PIX
export type SendPixButtonRequest = RequestBody<'sendPixButton'>
export type SendPixButtonResponse = ResponseBody<'sendPixButton'>

// GET /message/async — Consultar fila async de envio direto
export type GetAsyncQueueStatusResponse = ResponseBody<'getAsyncQueueStatus'>

// DELETE /message/async — Limpar fila async de envio direto
export type ClearAsyncQueueResponse = ResponseBody<'clearAsyncQueue'>

// POST /instance/updateDelaySettings — Configurar delay entre mensagens async
export type UpdateDelaySettingsRequest = RequestBody<'updateDelaySettings'>
export type UpdateDelaySettingsResponse = ResponseBody<'updateDelaySettings'>

// POST /message/download — Baixar arquivo de uma mensagem
export type DownloadMessageRequest = RequestBody<'downloadMessage'>
export type DownloadMessageResponse = ResponseBody<'downloadMessage'>

// POST /message/find — Buscar mensagens em um chat
export type FindMessagesRequest = RequestBody<'findMessages'>
export type FindMessagesResponse = ResponseBody<'findMessages'>

// POST /message/status — Status da mensagem em grupo
export type GetMessageReceiptsRequest = RequestBody<'getMessageReceipts'>
export type GetMessageReceiptsResponse = ResponseBody<'getMessageReceipts'>

// POST /message/history-sync — Solicitar histórico sob demanda de um chat
export type RequestHistorySyncRequest = RequestBody<'requestHistorySync'>
export type RequestHistorySyncResponse = ResponseBody<'requestHistorySync'>

// POST /message/reload — Recuperar mensagem que não abriu
export type ReloadMessageRequest = RequestBody<'reloadMessage'>
export type ReloadMessageResponse = ResponseBody<'reloadMessage'>

// GET /instance/history-sync/status — Consultar o processamento do histórico inicial
export type GetHistorySyncStatusResponse = ResponseBody<'getHistorySyncStatus'>

// POST /message/markread — Marcar mensagens como lidas
export type MarkMessageReadRequest = RequestBody<'markMessageRead'>
export type MarkMessageReadResponse = ResponseBody<'markMessageRead'>

// POST /message/react — Enviar reação a uma mensagem
export type ReactToMessageRequest = RequestBody<'reactToMessage'>
export type ReactToMessageResponse = ResponseBody<'reactToMessage'>

// POST /message/delete — Apagar Mensagem Para Todos
export type DeleteMessageRequest = RequestBody<'deleteMessage'>
export type DeleteMessageResponse = ResponseBody<'deleteMessage'>

// POST /message/edit — Edita uma mensagem enviada
export type EditMessageRequest = RequestBody<'editMessage'>
export type EditMessageResponse = ResponseBody<'editMessage'>

// POST /message/pin — Fixa ou desafixa uma mensagem
export type PinMessageRequest = RequestBody<'pinMessage'>
export type PinMessageResponse = ResponseBody<'pinMessage'>

// POST /group/create — Criar um novo grupo
export type CreateGroupRequest = RequestBody<'createGroup'>
export type CreateGroupResponse = ResponseBody<'createGroup'>

// POST /group/info — Consultar detalhes e membros de um grupo
export type GetGroupInfoRequest = RequestBody<'getGroupInfo'>
export type GetGroupInfoResponse = ResponseBody<'getGroupInfo'>

// POST /group/inviteInfo — Obter informações de um grupo pelo código de convite
export type GetGroupInviteInfoRequest = RequestBody<'getGroupInviteInfo'>
export type GetGroupInviteInfoResponse = ResponseBody<'getGroupInviteInfo'>

// GET /group/invitelink/{groupJID} — Gerar link de convite para um grupo
export type GetGroupInviteLinkPath = PathParams<'getGroupInviteLink'>
export type GetGroupInviteLinkResponse = ResponseBody<'getGroupInviteLink'>

// POST /group/join — Entrar em um grupo usando código de convite
export type JoinGroupRequest = RequestBody<'joinGroup'>
export type JoinGroupResponse = ResponseBody<'joinGroup'>

// POST /group/leave — Sair de um grupo
export type LeaveGroupRequest = RequestBody<'leaveGroup'>
export type LeaveGroupResponse = ResponseBody<'leaveGroup'>

// GET /group/list — Listar todos os grupos (legado)
export type ListGroupsQuery = QueryParams<'listGroups'>
export type ListGroupsResponse = ResponseBody<'listGroups'>

// POST /group/list — Listar grupos em páginas (recomendado)
export type RefreshGroupsRequest = RequestBody<'refreshGroups'>
export type RefreshGroupsResponse = ResponseBody<'refreshGroups'>

// POST /group/resetInviteCode — Resetar código de convite do grupo
export type ResetGroupInviteCodeRequest = RequestBody<'resetGroupInviteCode'>
export type ResetGroupInviteCodeResponse = ResponseBody<'resetGroupInviteCode'>

// POST /group/updateAnnounce — Configurar permissões de envio de mensagens no grupo
export type UpdateGroupAnnounceRequest = RequestBody<'updateGroupAnnounce'>
export type UpdateGroupAnnounceResponse = ResponseBody<'updateGroupAnnounce'>

// POST /group/updateJoinApproval — Configurar aprovação para entrada no grupo
export type UpdateGroupJoinApprovalRequest = RequestBody<'updateGroupJoinApproval'>
export type UpdateGroupJoinApprovalResponse = ResponseBody<'updateGroupJoinApproval'>

// POST /group/updateMemberAddMode — Configurar quem pode adicionar novos membros ao grupo
export type UpdateGroupMemberAddModeRequest = RequestBody<'updateGroupMemberAddMode'>
export type UpdateGroupMemberAddModeResponse = ResponseBody<'updateGroupMemberAddMode'>

// POST /group/updateDescription — Atualizar descrição do grupo
export type UpdateGroupDescriptionRequest = RequestBody<'updateGroupDescription'>
export type UpdateGroupDescriptionResponse = ResponseBody<'updateGroupDescription'>

// POST /group/ephemeral — Configurar mensagens temporárias em grupo
export type UpdateGroupEphemeralRequest = RequestBody<'updateGroupEphemeral'>
export type UpdateGroupEphemeralResponse = ResponseBody<'updateGroupEphemeral'>

// POST /group/updateImage — Atualizar imagem do grupo
export type UpdateGroupImageRequest = RequestBody<'updateGroupImage'>
export type UpdateGroupImageResponse = ResponseBody<'updateGroupImage'>

// POST /group/updateLocked — Configurar permissão de edição do grupo
export type UpdateGroupLockedRequest = RequestBody<'updateGroupLocked'>
export type UpdateGroupLockedResponse = ResponseBody<'updateGroupLocked'>

// POST /group/updateName — Atualizar nome do grupo
export type UpdateGroupNameRequest = RequestBody<'updateGroupName'>
export type UpdateGroupNameResponse = ResponseBody<'updateGroupName'>

// POST /group/updateParticipants — Gerenciar participantes do grupo
export type UpdateGroupParticipantsRequest = RequestBody<'updateGroupParticipants'>
export type UpdateGroupParticipantsResponse = ResponseBody<'updateGroupParticipants'>

// POST /community/create — Criar uma comunidade
export type CreateCommunityRequest = RequestBody<'createCommunity'>
export type CreateCommunityResponse = ResponseBody<'createCommunity'>

// POST /community/editgroups — Gerenciar grupos em uma comunidade
export type EditCommunityGroupsRequest = RequestBody<'editCommunityGroups'>
export type EditCommunityGroupsResponse = ResponseBody<'editCommunityGroups'>

// POST /newsletter/create — Criar canal
export type CreateNewsletterRequest = RequestBody<'createNewsletter'>
export type CreateNewsletterResponse = ResponseBody<'createNewsletter'>

// GET /newsletter/list — Listar canais inscritos
export type ListNewslettersResponse = ResponseBody<'listNewsletters'>

// POST /newsletter/info — Buscar informações de um canal
export type GetNewsletterInfoRequest = RequestBody<'getNewsletterInfo'>
export type GetNewsletterInfoResponse = ResponseBody<'getNewsletterInfo'>

// POST /newsletter/link — Buscar canal por link-chave de convite
export type GetNewsletterInfoWithInviteRequest = RequestBody<'getNewsletterInfoWithInvite'>
export type GetNewsletterInfoWithInviteResponse = ResponseBody<'getNewsletterInfoWithInvite'>

// POST /newsletter/subscribe — Assinar live updates temporários de um canal
export type SubscribeNewsletterLiveUpdatesRequest = RequestBody<'subscribeNewsletterLiveUpdates'>
export type SubscribeNewsletterLiveUpdatesResponse = ResponseBody<'subscribeNewsletterLiveUpdates'>

// POST /newsletter/messages — Buscar mensagens de um canal
export type GetNewsletterMessagesRequest = RequestBody<'getNewsletterMessages'>
export type GetNewsletterMessagesResponse = ResponseBody<'getNewsletterMessages'>

// POST /newsletter/messages/edit — Editar mensagem recente de um canal
export type EditNewsletterMessageRequest = RequestBody<'editNewsletterMessage'>
export type EditNewsletterMessageResponse = ResponseBody<'editNewsletterMessage'>

// POST /newsletter/messages/delete — Deletar mensagem recente de um canal
export type DeleteNewsletterMessageRequest = RequestBody<'deleteNewsletterMessage'>
export type DeleteNewsletterMessageResponse = ResponseBody<'deleteNewsletterMessage'>

// POST /newsletter/viewed — Marcar posts do canal como visualizados
export type MarkNewsletterViewedRequest = RequestBody<'markNewsletterViewed'>
export type MarkNewsletterViewedResponse = ResponseBody<'markNewsletterViewed'>

// POST /newsletter/reaction — Reagir a um post do canal
export type ReactNewsletterMessageRequest = RequestBody<'reactNewsletterMessage'>
export type ReactNewsletterMessageResponse = ResponseBody<'reactNewsletterMessage'>

// POST /newsletter/follow — Seguir canal
export type FollowNewsletterRequest = RequestBody<'followNewsletter'>
export type FollowNewsletterResponse = ResponseBody<'followNewsletter'>

// POST /newsletter/unfollow — Deixar de seguir canal
export type UnfollowNewsletterRequest = RequestBody<'unfollowNewsletter'>
export type UnfollowNewsletterResponse = ResponseBody<'unfollowNewsletter'>

// POST /newsletter/mute — Silenciar canal
export type MuteNewsletterRequest = RequestBody<'muteNewsletter'>
export type MuteNewsletterResponse = ResponseBody<'muteNewsletter'>

// POST /newsletter/unmute — Remover mute do canal
export type UnmuteNewsletterRequest = RequestBody<'unmuteNewsletter'>
export type UnmuteNewsletterResponse = ResponseBody<'unmuteNewsletter'>

// POST /newsletter/delete — Deletar canal
export type DeleteNewsletterRequest = RequestBody<'deleteNewsletter'>
export type DeleteNewsletterResponse = ResponseBody<'deleteNewsletter'>

// POST /newsletter/picture — Atualizar foto do canal
export type UpdateNewsletterPictureRequest = RequestBody<'updateNewsletterPicture'>
export type UpdateNewsletterPictureResponse = ResponseBody<'updateNewsletterPicture'>

// POST /newsletter/name — Atualizar nome do canal
export type UpdateNewsletterNameRequest = RequestBody<'updateNewsletterName'>
export type UpdateNewsletterNameResponse = ResponseBody<'updateNewsletterName'>

// POST /newsletter/description — Atualizar descrição do canal
export type UpdateNewsletterDescriptionRequest = RequestBody<'updateNewsletterDescription'>
export type UpdateNewsletterDescriptionResponse = ResponseBody<'updateNewsletterDescription'>

// POST /newsletter/settings — Atualizar configurações do canal
export type UpdateNewsletterSettingsRequest = RequestBody<'updateNewsletterSettings'>
export type UpdateNewsletterSettingsResponse = ResponseBody<'updateNewsletterSettings'>

// POST /newsletter/search — Pesquisar canais públicos
export type SearchNewsletterDirectoryRequest = RequestBody<'searchNewsletterDirectory'>
export type SearchNewsletterDirectoryResponse = ResponseBody<'searchNewsletterDirectory'>

// POST /newsletter/admin/invite — Convidar admin do canal
export type InviteNewsletterAdminRequest = RequestBody<'inviteNewsletterAdmin'>
export type InviteNewsletterAdminResponse = ResponseBody<'inviteNewsletterAdmin'>

// POST /newsletter/admin/accept — Aceitar convite de admin do canal
export type AcceptNewsletterAdminInviteRequest = RequestBody<'acceptNewsletterAdminInvite'>
export type AcceptNewsletterAdminInviteResponse = ResponseBody<'acceptNewsletterAdminInvite'>

// POST /newsletter/admin/remove — Remover admin do canal
export type RemoveNewsletterAdminRequest = RequestBody<'removeNewsletterAdmin'>
export type RemoveNewsletterAdminResponse = ResponseBody<'removeNewsletterAdmin'>

// POST /newsletter/admin/revoke — Revogar convite de admin do canal
export type RevokeNewsletterAdminInviteRequest = RequestBody<'revokeNewsletterAdminInvite'>
export type RevokeNewsletterAdminInviteResponse = ResponseBody<'revokeNewsletterAdminInvite'>

// POST /newsletter/owner/transfer — Transferir dono do canal
export type TransferNewsletterOwnershipRequest = RequestBody<'transferNewsletterOwnership'>
export type TransferNewsletterOwnershipResponse = ResponseBody<'transferNewsletterOwnership'>

// GET /webhook — Ver Webhook da Instância
export type GetWebhookResponse = ResponseBody<'getWebhook'>

// POST /webhook — Configurar Webhook da Instância
export type UpdateWebhookRequest = RequestBody<'updateWebhook'>
export type UpdateWebhookResponse = ResponseBody<'updateWebhook'>

// GET /webhook/errors — Ver as falhas do webhook local
export type GetWebhookErrorsResponse = ResponseBody<'getWebhookErrors'>

// GET /globalwebhook — Ver Webhook Global
export type GetGlobalWebhookResponse = ResponseBody<'getGlobalWebhook'>

// POST /globalwebhook — Configurar Webhook Global
export type UpdateGlobalWebhookRequest = RequestBody<'updateGlobalWebhook'>
export type UpdateGlobalWebhookResponse = ResponseBody<'updateGlobalWebhook'>

// GET /globalwebhook/errors — Ver as falhas do webhook global
export type GetGlobalWebhookErrorsResponse = ResponseBody<'getGlobalWebhookErrors'>

// GET /sse — Server-Sent Events (SSE)
export type SubscribeSSEQuery = QueryParams<'subscribeSSE'>
export type SubscribeSSEResponse = ResponseBody<'subscribeSSE'>

// POST /sender/simple — Criar nova campanha (Simples)
export type SendSimpleCampaignRequest = RequestBody<'sendSimpleCampaign'>
export type SendSimpleCampaignResponse = ResponseBody<'sendSimpleCampaign'>

// POST /sender/advanced — Criar envio em massa avançado
export type SendAdvancedCampaignRequest = RequestBody<'sendAdvancedCampaign'>
export type SendAdvancedCampaignResponse = ResponseBody<'sendAdvancedCampaign'>

// POST /sender/edit — Controlar campanha de envio em massa
export type EditCampaignRequest = RequestBody<'editCampaign'>
export type EditCampaignResponse = ResponseBody<'editCampaign'>

// POST /sender/cleardone — Limpar mensagens enviadas
export type ClearDoneCampaignsRequest = RequestBody<'clearDoneCampaigns'>
export type ClearDoneCampaignsResponse = ResponseBody<'clearDoneCampaigns'>

// DELETE /sender/clearall — Limpar toda fila de mensagens
export type ClearAllCampaignsResponse = ResponseBody<'clearAllCampaigns'>

// GET /sender/listfolders — Listar campanhas de envio
export type ListCampaignFoldersQuery = QueryParams<'listCampaignFolders'>
export type ListCampaignFoldersResponse = ResponseBody<'listCampaignFolders'>

// POST /sender/listmessages — Listar mensagens de uma campanha
export type ListCampaignMessagesRequest = RequestBody<'listCampaignMessages'>
export type ListCampaignMessagesResponse = ResponseBody<'listCampaignMessages'>

// GET /sender/stats — Consultar estado e métricas das campanhas
export type GetCampaignStatsResponse = ResponseBody<'getCampaignStats'>

// POST /chat/block — Bloqueia ou desbloqueia contato do WhatsApp
export type BlockChatRequest = RequestBody<'blockChat'>
export type BlockChatResponse = ResponseBody<'blockChat'>

// GET /chat/blocklist — Lista contatos bloqueados
export type GetBlocklistResponse = ResponseBody<'getBlocklist'>

// POST /chat/labels — Gerencia labels de um chat
export type SetChatLabelsRequest = RequestBody<'setChatLabels'>
export type SetChatLabelsResponse = ResponseBody<'setChatLabels'>

// POST /chat/delete — Deleta chat
export type DeleteChatRequest = RequestBody<'deleteChat'>
export type DeleteChatResponse = ResponseBody<'deleteChat'>

// POST /chat/archive — Arquivar/desarquivar chat
export type ArchiveChatRequest = RequestBody<'archiveChat'>
export type ArchiveChatResponse = ResponseBody<'archiveChat'>

// POST /chat/ephemeral — Configurar mensagens temporárias em chat privado
export type UpdateChatEphemeralRequest = RequestBody<'updateChatEphemeral'>
export type UpdateChatEphemeralResponse = ResponseBody<'updateChatEphemeral'>

// POST /chat/read — Marcar chat como lido/não lido
export type MarkChatReadRequest = RequestBody<'markChatRead'>
export type MarkChatReadResponse = ResponseBody<'markChatRead'>

// POST /chat/mute — Silenciar chat
export type MuteChatRequest = RequestBody<'muteChat'>
export type MuteChatResponse = ResponseBody<'muteChat'>

// POST /chat/pin — Fixar/desafixar chat
export type PinChatRequest = RequestBody<'pinChat'>
export type PinChatResponse = ResponseBody<'pinChat'>

// POST /chat/find — Busca chats com filtros
export type FindChatsRequest = RequestBody<'findChats'>
export type FindChatsResponse = ResponseBody<'findChats'>

// POST /chat/notes — Consultar notas internas do chat
export type GetChatNotesRequest = RequestBody<'getChatNotes'>
export type GetChatNotesResponse = ResponseBody<'getChatNotes'>

// POST /chat/notes/refresh — Recarregar notas internas do chat no WhatsApp
export type RefreshChatNotesRequest = RequestBody<'refreshChatNotes'>
export type RefreshChatNotesResponse = ResponseBody<'refreshChatNotes'>

// POST /chat/notes/edit — Editar notas internas do chat
export type EditChatNotesRequest = RequestBody<'editChatNotes'>
export type EditChatNotesResponse = ResponseBody<'editChatNotes'>

// GET /chat/totalcount — Consultar contadores de chats
export type CountChatsResponse = ResponseBody<'countChats'>

// POST /chat/editLead — Edita informações de lead
export type EditLeadRequest = RequestBody<'editLead'>
export type EditLeadResponse = ResponseBody<'editLead'>

// POST /lead/resolve — Conclui conversas (aguardando você)
export type ResolveLeadsRequest = RequestBody<'resolveLeads'>
export type ResolveLeadsResponse = ResponseBody<'resolveLeads'>

// GET /lead/tags — Lista tags de lead
export type ListLeadTagsResponse = ResponseBody<'listLeadTags'>

// POST /lead/tags/edit — Cria, edita ou apaga uma tag de lead
export type EditLeadTagRequest = RequestBody<'editLeadTag'>
export type EditLeadTagResponse = ResponseBody<'editLeadTag'>

// GET /contacts — Retorna lista de contatos do WhatsApp
export type CheckContactsQuery = QueryParams<'checkContacts'>
export type CheckContactsResponse = ResponseBody<'checkContacts'>

// POST /contacts/list — Listar todos os contatos com paginacao
export type ListContactsRequest = RequestBody<'listContacts'>
export type ListContactsResponse = ResponseBody<'listContacts'>

// POST /contact/add — Adiciona um contato à agenda
export type AddContactRequest = RequestBody<'addContact'>
export type AddContactResponse = ResponseBody<'addContact'>

// POST /contact/remove — Remove um contato da agenda
export type RemoveContactRequest = RequestBody<'removeContact'>
export type RemoveContactResponse = ResponseBody<'removeContact'>

// POST /chat/details — Consultar detalhes de um chat
export type GetChatDetailsRequest = RequestBody<'getChatDetails'>
export type GetChatDetailsResponse = ResponseBody<'getChatDetails'>

// POST /chat/check — Verificar Números no WhatsApp
export type CheckChatRequest = RequestBody<'checkChat'>
export type CheckChatResponse = ResponseBody<'checkChat'>

// POST /label/edit — Criar, editar ou deletar etiqueta
export type EditLabelRequest = RequestBody<'editLabel'>
export type EditLabelResponse = ResponseBody<'editLabel'>

// GET /labels — Buscar todas as etiquetas
export type ListLabelsResponse = ResponseBody<'listLabels'>

// POST /labels/refresh — Iniciar recarga de etiquetas do WhatsApp
export type RefreshLabelsRequest = RequestBody<'refreshLabels'>
export type RefreshLabelsResponse = ResponseBody<'refreshLabels'>

// POST /call/make — Iniciar chamada de voz
export type MakeCallRequest = RequestBody<'makeCall'>
export type MakeCallResponse = ResponseBody<'makeCall'>

// POST /call/reject — Rejeitar chamada recebida
export type RejectCallRequest = RequestBody<'rejectCall'>
export type RejectCallResponse = ResponseBody<'rejectCall'>

// GET /chatwoot/config — Obter configuração do Chatwoot
export type GetChatwootConfigResponse = ResponseBody<'getChatwootConfig'>

// PUT /chatwoot/config — Atualizar configuração do Chatwoot
export type UpdateChatwootConfigRequest = RequestBody<'updateChatwootConfig'>
export type UpdateChatwootConfigResponse = ResponseBody<'updateChatwootConfig'>

// POST /business/get/profile — Obter o perfil comercial
export type PostBusinessGetProfileRequest = RequestBody<'postBusinessGetProfile'>
export type PostBusinessGetProfileResponse = ResponseBody<'postBusinessGetProfile'>

// GET /business/get/categories — Obter as categorias de negócios
export type GetBusinessGetCategoriesResponse = ResponseBody<'getBusinessGetCategories'>

// POST /business/update/profile — Atualizar o perfil comercial
export type PostBusinessUpdateProfileRequest = RequestBody<'postBusinessUpdateProfile'>
export type PostBusinessUpdateProfileResponse = ResponseBody<'postBusinessUpdateProfile'>

// POST /business/catalog/list — Listar os produtos do catálogo
export type GetCatalogRequest = RequestBody<'getCatalog'>
export type GetCatalogResponse = ResponseBody<'getCatalog'>

// POST /business/catalog/info — Obter informações de um produto do catálogo
export type PostBusinessCatalogInfoRequest = RequestBody<'postBusinessCatalogInfo'>
export type PostBusinessCatalogInfoResponse = ResponseBody<'postBusinessCatalogInfo'>

// POST /business/catalog/delete — Deletar um produto do catálogo
export type PostBusinessCatalogDeleteRequest = RequestBody<'postBusinessCatalogDelete'>
export type PostBusinessCatalogDeleteResponse = ResponseBody<'postBusinessCatalogDelete'>

// POST /business/catalog/show — Mostrar um produto do catálogo
export type PostBusinessCatalogShowRequest = RequestBody<'postBusinessCatalogShow'>
export type PostBusinessCatalogShowResponse = ResponseBody<'postBusinessCatalogShow'>

// POST /business/catalog/hide — Ocultar um produto do catálogo
export type PostBusinessCatalogHideRequest = RequestBody<'postBusinessCatalogHide'>
export type PostBusinessCatalogHideResponse = ResponseBody<'postBusinessCatalogHide'>

// POST /admin/restart — Reiniciar a aplicação
export type PostAdminRestartResponse = ResponseBody<'postAdminRestart'>

// POST /admin/token/rotate — Rotacionar admin token
export type RotateAdminTokenResponse = ResponseBody<'rotateAdminToken'>

// POST /chat/avatar — Consultar avatar de um chat
export type GetChatAvatarRequest = RequestBody<'getChatAvatar'>
export type GetChatAvatarResponse = ResponseBody<'getChatAvatar'>

// POST /business/catalog/save — Criar ou editar um produto do catálogo
export type PostBusinessCatalogSaveRequest = RequestBody<'postBusinessCatalogSave'>
export type PostBusinessCatalogSaveResponse = ResponseBody<'postBusinessCatalogSave'>

// POST /send/event — Enviar evento
export type SendEventRequest = RequestBody<'sendEvent'>
export type SendEventResponse = ResponseBody<'sendEvent'>

// GET /business/catalog/collection/list — Listar coleções do catálogo
export type ListBusinessCatalogCollectionsQuery = QueryParams<'listBusinessCatalogCollections'>
export type ListBusinessCatalogCollectionsResponse = ResponseBody<'listBusinessCatalogCollections'>

// POST /business/catalog/collection/create — Criar coleção no catálogo
export type CreateBusinessCatalogCollectionRequest = RequestBody<'createBusinessCatalogCollection'>
export type CreateBusinessCatalogCollectionResponse = ResponseBody<'createBusinessCatalogCollection'>

// PATCH /business/catalog/collection/{id} — Editar coleção do catálogo
export type UpdateBusinessCatalogCollectionRequest = RequestBody<'updateBusinessCatalogCollection'>
export type UpdateBusinessCatalogCollectionPath = PathParams<'updateBusinessCatalogCollection'>
export type UpdateBusinessCatalogCollectionResponse = ResponseBody<'updateBusinessCatalogCollection'>

// DELETE /business/catalog/collection/{id} — Apagar coleção do catálogo
export type DeleteBusinessCatalogCollectionPath = PathParams<'deleteBusinessCatalogCollection'>
export type DeleteBusinessCatalogCollectionResponse = ResponseBody<'deleteBusinessCatalogCollection'>

// GET /quick-replies — Listar respostas rápidas
export type ListQuickRepliesPaginatedQuery = QueryParams<'listQuickRepliesPaginated'>
export type ListQuickRepliesPaginatedResponse = ResponseBody<'listQuickRepliesPaginated'>

// POST /quick-replies — Criar resposta rápida
export type CreateQuickReplyRequest = RequestBody<'createQuickReply'>
export type CreateQuickReplyResponse = ResponseBody<'createQuickReply'>

// GET /quick-replies/{id} — Ver resposta rápida
export type GetQuickReplyPath = PathParams<'getQuickReply'>
export type GetQuickReplyResponse = ResponseBody<'getQuickReply'>

// PATCH /quick-replies/{id} — Editar resposta rápida
export type UpdateQuickReplyRequest = RequestBody<'updateQuickReply'>
export type UpdateQuickReplyPath = PathParams<'updateQuickReply'>
export type UpdateQuickReplyResponse = ResponseBody<'updateQuickReply'>

// DELETE /quick-replies/{id} — Apagar resposta rápida
export type DeleteQuickReplyPath = PathParams<'deleteQuickReply'>
export type DeleteQuickReplyResponse = ResponseBody<'deleteQuickReply'>
