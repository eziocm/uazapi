# Changelog

## 2.0.0

Reescrita para a **API uazapi v3** (contrato OpenAPI 3.0.2).

### Adicionado
- Cobertura completa das 161 operações do contrato, conferida pelo teste `tests/coverage.test.ts`.
- Tipos gerados do OpenAPI oficial (`npm run generate` / `npm run spec:update`): aliases `<Operação>Request`, `Response`, `Query` e `Path`, schemas de `components` e helpers `RequestBody<Op>` / `ResponseBody<Op>`.
- Payloads tipados dos 14 eventos de webhook/SSE (`WebhookPayload<'messages'>`), `isWebhookEvent()` e `WEBHOOK_EVENTS`.
- Novos módulos: `admin`, `newsletter` (canais), `sse` (Server-Sent Events com async iterator e `parseEventStream`) e `lead` (CRM).
- Novos endpoints: privacidade, limites de mensagens, rotação de tokens, campos admin, histórico sob demanda, recibos, reload de mensagem, fila async, notas internas, contadores de chats, avatar, mensagens temporárias, aprovação de entrada e modo de adição em grupos, coleções de catálogo, `send/event`, status de pagamento, webhook global e diagnóstico de falhas, regiões do proxy gerenciado.
- Server URL padrão agora é o placeholder `https://[SERVER].uazapi.com` (`DEFAULT_BASE_URL`), com erro claro se não for configurada.
- `HttpClient`: `PATCH`, endpoints sem autenticação (`authType: 'none'`), `AbortSignal`, query com arrays, preservação de prefixo de path no `baseUrl`, mensagem da API incluída no `UazapiError`, acesso a `client.http`.

### Alterado (breaking)
- Rotas e corpos seguem o contrato v3. Veja a tabela de migração no README.
- `campaign.pause` → `campaign.stop`; `chat.editLead` → `lead.edit`; `contact.getInfo` → `contact.getDetails`.
- Tipos de request/response escritos à mão foram substituídos pelos gerados.

### Removido
- Módulo `chatbot`: endpoints `/agent`, `/trigger`, `/knowledge` e `/function` não existem na v3.
- Métodos sem rota na v3: `instance.deleteByName/logout/restart/updateProfile/updateChatbotSettings`, `send.link/template/file/gif/reaction`, `chat.list/search`, `group.setPhoto`, `label.manage`, `webhook.remove`, `campaign.clearOldMessages`.

## 1.0.0

Versão inicial (API uazapi v2).
