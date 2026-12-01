# @eziocm/uazapi

SDK TypeScript para a API [uazapi](https://docs.uazapi.com) (WhatsApp), **v3 — contrato OpenAPI 3.0.2**.

- Cobre as **161 operações** do contrato oficial, com um teste que confere cada uma contra o spec.
- Tipos de request e response **gerados do OpenAPI oficial**: autocomplete e validação em todos os campos.
- Payloads de webhook e SSE tipados para os 14 eventos.
- Sem dependências em runtime (usa `fetch` nativo) e build dual ESM/CJS. Requer Node 18 ou mais recente.

## Instalação

```bash
npm install @eziocm/uazapi
```

## Início rápido

```typescript
import { UazapiClient } from '@eziocm/uazapi'

const client = new UazapiClient({
  baseUrl: 'https://sua-instancia.uazapi.com',
  adminToken: 'seu-admin-token', // só para operações administrativas
})

const res = await client.send.text('instance-token', {
  number: '5511999999999',
  text: 'Olá!',
})
console.log(res.messageid)

const status = await client.instance.getStatus('instance-token')
```

## Configuração

```typescript
interface UazapiClientConfig {
  baseUrl: string                    // Server URL (obrigatório). Prefixos de path são preservados.
  adminToken?: string                // Header `admintoken` para operações admin
  openaiApiKey?: string              // Padrão para transcrição em message.download/transcribe
  timeout?: number                   // ms (padrão: 30000; 0 desativa)
  headers?: Record<string, string>   // Headers extras em todas as requisições
}
```

### Autenticação

| Tipo | Header | Uso |
|------|--------|-----|
| Instância | `token` | Passado como **primeiro argumento** de cada método (`instanceToken`) |
| Admin | `admintoken` | Vem de `adminToken` na configuração |
| Nenhuma | — | `admin.serverStatus()`, `proxy.listCountries()` e `proxy.listCities()` |

### Variáveis de ambiente

`createUazapiClient()` e o singleton `uazapiClient` usam como fallback (sem `baseUrl` nem `UAZAPI_URL`, a Server URL fica como o placeholder `https://[SERVER].uazapi.com` e as requisições lançam `UazapiError` até ser configurada):

| Variável | Descrição |
|----------|-----------|
| `UAZAPI_URL` | Server URL |
| `UAZAPI_ADMIN_TOKEN` | Token de administrador |
| `OPENAI_API_KEY` | Chave OpenAI para transcrição |

## Módulos

| Módulo | Cobertura |
|--------|-----------|
| `client.admin` | Status do servidor, reinício, rotação do admin token |
| `client.instance` | Criar, listar, conectar, desconectar, resetar, status, limites, renomear, excluir, privacidade, presença, campos admin, rotação de token, status do histórico, delay async, mapa de campos CRM |
| `client.proxy` | Proxy da instância e países/cidades do proxy gerenciado |
| `client.profile` | Nome e imagem do perfil |
| `client.send` | Texto, mídia, contato, localização, status, menu, carrossel, botão de localização, pedido de pagamento, status de pagamento, PIX, evento. Atalhos: `image`, `video`, `audio`, `ptt`, `ptv`, `document`, `sticker`, `buttons`, `list`, `poll` |
| `client.message` | Presença, download/transcrição, busca, recibos, histórico sob demanda, reload, leitura, reação, edição, exclusão, fixação, fila async |
| `client.group` | Grupos e comunidades: criação, info, convites, entrada/saída, listagem (legada e paginada) e todas as configurações e participantes |
| `client.newsletter` | Canais: criação, listagem, info, busca no diretório, mensagens, reações, follow/mute, configurações, administração e transferência de dono |
| `client.webhook` | Webhook da instância e global, com diagnóstico de falhas |
| `client.sse` | Eventos em tempo real via Server-Sent Events |
| `client.campaign` | Envio em massa simples e avançado, controle, listagem, mensagens e métricas |
| `client.chat` | Busca, contadores, excluir, arquivar, fixar, silenciar, lido/não lido, mensagens temporárias, etiquetas, notas internas, avatar |
| `client.contact` | Agenda, listagem paginada, verificação de números, detalhes, bloqueios |
| `client.lead` | CRM: editar lead, concluir atendimentos, tags de lead |
| `client.label` | Listar, criar/editar/apagar e recarregar etiquetas |
| `client.call` | Fazer e rejeitar chamadas |
| `client.chatwoot` | Configuração da integração Chatwoot |
| `client.business` | Perfil comercial, categorias, catálogo de produtos e coleções |
| `client.quickReply` | CRUD de respostas rápidas |

Cada método documenta no JSDoc o verbo, o path, a autenticação e o link da referência oficial.

## Exemplos

### Instâncias

```typescript
const created = await client.instance.create({ name: 'minha-instancia' }) // admin
const token = created.token!

const qr = await client.instance.connect(token)                 // QR Code
const pair = await client.instance.connect(token, { phone: '5511999999999' }) // pair code

const all = await client.instance.listAll()                     // admin
const limits = await client.instance.getMessageLimits(token)
```

### Envio

```typescript
await client.send.image(token, {
  number: '5511999999999',
  file: 'https://exemplo.com/foto.jpg',
  text: 'Legenda',
})

await client.send.ptt(token, { number: '5511999999999', file: 'https://exemplo.com/audio.ogg' })

await client.send.location(token, {
  number: '5511999999999',
  latitude: -23.5505,
  longitude: -46.6333,
  name: 'São Paulo',
})

await client.send.poll(token, {
  number: '5511999999999',
  text: 'Qual sua cor favorita?',
  choices: ['Azul', 'Vermelho'],
})
```

### Contatos e chats

```typescript
const check = await client.contact.checkNumber(token, { numbers: ['5511999999999'] })
await client.contact.block(token, { number: '5511999999999', block: true })
await client.contact.unblock(token, '5511999999999')

const chats = await client.chat.find(token, { wa_isGroup: false, limit: 20 })
await client.chat.archive(token, { number: '5511999999999', archive: true })
```

### Grupos e canais

```typescript
const group = await client.group.create(token, {
  name: 'Meu Grupo',
  participants: ['5511999999999'],
})
const info = await client.group.getInfo(token, { groupjid: '120363000000000000@g.us' })
await client.group.addParticipants(token, '120363000000000000@g.us', ['5511888888888'])

const channel = await client.newsletter.create(token, { name: 'Novidades' })
```

### Webhooks

```typescript
await client.webhook.set(token, {
  url: 'https://meusite.com/webhook',
  events: ['messages', 'connection'],
})
const errors = await client.webhook.getErrors(token)
```

Tipando o receptor:

```typescript
import { isWebhookEvent, type WebhookPayload } from '@eziocm/uazapi'

app.post('/webhook', (req, res) => {
  const body: unknown = req.body
  if (isWebhookEvent(body, 'messages')) {
    console.log(body.message?.chatid) // tipado como WebhookPayload<'messages'>
  }
  res.sendStatus(200)
})
```

### Eventos em tempo real (SSE)

```typescript
const controller = new AbortController()

for await (const evt of client.sse.subscribe(token, {
  events: ['messages', 'chats'],
  excludeMessages: ['wasSentByApi'],
  signal: controller.signal,
})) {
  console.log(evt.data)
}

// Ou com EventSource (atenção: o token vai na URL)
const url = client.sse.url(token, { events: ['messages'] })
```

### Envio em massa

```typescript
const campaign = await client.campaign.create(token, {
  numbers: ['5511999999999'],
  type: 'text',
  text: 'Aproveite nossa oferta!',
  delayMin: 10,
  delayMax: 30,
  scheduled_for: 1,
})
await client.campaign.stop(token, 'folder-id')
await client.campaign.continue(token, 'folder-id')
const stats = await client.campaign.getStats(token)
```

### Transcrição de áudio

```typescript
const client = new UazapiClient({ baseUrl, openaiApiKey: process.env.OPENAI_API_KEY })
const result = await client.message.transcribe(token, { id: 'MESSAGE_ID' })
```

## Tipos

Todos os tipos vêm do contrato oficial:

```typescript
import type {
  SendTextRequest,          // <OperationId>Request
  SendTextResponse,         // <OperationId>Response
  ListRegionCitiesQuery,    // <OperationId>Query
  Instance, Chat, Message,  // schemas de components
  WebhookPayload,           // payload por evento
  RequestBody, ResponseBody // helpers genéricos por operationId
} from '@eziocm/uazapi'

type Body = RequestBody<'sendMenu'>
```

Para chamadas fora dos módulos, use `client.http.get/post/put/patch/delete`.

## Tratamento de erros

```typescript
import { UazapiError } from '@eziocm/uazapi'

try {
  await client.send.text(token, { number: '5511999999999', text: 'Olá!' })
} catch (error) {
  if (error instanceof UazapiError) {
    error.statusCode // ex.: 401, 404, 429
    error.response   // corpo da resposta (JSON ou texto)
    error.path       // ex.: '/send/text'
    error.method     // ex.: 'POST'
  }
}
```

## Atualizando para uma nova versão da API

```bash
npm run spec:update   # baixa o openapi-bundled.json oficial e regenera src/generated/
npm test              # o teste de cobertura lista operações novas sem método no SDK
```

## Migração da v1 para a v2

A v2 segue a API uazapi v3. As rotas removidas da API saíram do SDK, e os tipos escritos à mão foram substituídos pelos gerados.

| v1 | v2 |
|----|----|
| `client.chatbot.*` | Removido (os endpoints `/agent`, `/trigger`, `/knowledge` e `/function` não existem na v3) |
| `instance.create` → `/instance/init` | `instance.create` → `/instance/create` |
| `instance.deleteByName`, `logout`, `restart`, `updateProfile`, `updateChatbotSettings` | Removidos. Use `instance.delete`, `instance.disconnect`, `instance.reset` e `profile.*` |
| `send.link`, `send.template`, `send.file`, `send.gif`, `send.reaction` | Removidos. Use `send.text` (com `linkPreview`), `send.media` e `message.react` |
| `chat.list`, `chat.search` | `chat.find` |
| `chat.editLead` | `lead.edit` |
| `campaign.pause` | `campaign.stop` |
| `campaign.list` (`/sender/list`) | `campaign.list` (`/sender/listfolders`) |
| `campaign.clearOldMessages` | `campaign.clearDone` / `campaign.clearAll` |
| `contact.getInfo` | `contact.getDetails` |
| `group.setPhoto` | `group.updateImage` |
| `label.manage` | `chat.labels` |
| `message.markAsRead` etc. | Mesmos nomes, agora com os campos do contrato v3 |
| `webhook.remove`, `setGlobal` | `webhook.set` (com `enabled`/`action`) e `webhook.setGlobal` |
| `quickReply.edit` / `list` (`/quickreply/*`) | `quickReply.create/get/update/delete/list` (`/quick-replies`) |

Novos na v2: `admin`, `newsletter`, `sse` e `lead`, além de privacidade, limites de mensagens, histórico sob demanda, recibos, notas internas, coleções de catálogo, eventos e status de pagamento.

## Licença

MIT
