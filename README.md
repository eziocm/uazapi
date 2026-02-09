# @eziocm/uazapi

TypeScript SDK completo para a API UAZAPI WhatsApp. Cobre todos os endpoints: instancias, mensagens, contatos, grupos, chats, webhooks, labels, campanhas e chatbot IA.

## Instalacao

```bash
npm install @eziocm/uazapi
```

## Quick Start

```typescript
import { UazapiClient } from '@eziocm/uazapi'

const client = new UazapiClient({
  baseUrl: 'https://sua-instancia.uazapi.com',
  adminToken: 'seu-admin-token',
})

// Enviar mensagem de texto
await client.send.text('instance-token', {
  number: '5511999999999',
  text: 'Ola!',
})

// Verificar status da instancia
const status = await client.instance.getStatus('instance-token')
```

## Configuracao

```typescript
interface UazapiClientConfig {
  baseUrl: string                    // URL base da API (obrigatorio)
  adminToken?: string                // Token admin (header: admintoken)
  openaiApiKey?: string              // Chave OpenAI para transcricao
  timeout?: number                   // Timeout em ms (padrao: 30000)
  headers?: Record<string, string>   // Headers adicionais
}
```

### Variaveis de Ambiente

O SDK usa estas variaveis como fallback quando nenhuma configuracao e fornecida:

| Variavel | Descricao |
|----------|-----------|
| `UAZAPI_URL` | URL base da API |
| `UAZAPI_ADMIN_TOKEN` | Token de administrador |
| `OPENAI_API_KEY` | Chave da API OpenAI |

```typescript
// Usando variaveis de ambiente (sem config explicita)
import { uazapiClient } from '@eziocm/uazapi'

await uazapiClient.instance.getStatus('token')
```

## Modulos

| Modulo | Descricao |
|--------|-----------|
| `client.instance` | Criar, conectar, status, presenca, perfil |
| `client.send` | Texto, midia, contato, localizacao, interativos |
| `client.message` | Download, transcricao, edicao, exclusao |
| `client.contact` | Verificacao, listagem, bloqueio |
| `client.group` | Criar, gerenciar participantes, convite |
| `client.chat` | Listar, arquivar, fixar, silenciar |
| `client.webhook` | Configurar, consultar, remover |
| `client.label` | Listar, atribuir, editar etiquetas |
| `client.campaign` | Envio em massa, controle de campanhas |
| `client.chatbot` | Configuracao IA, agentes, base de conhecimento |

## Exemplos

### Gerenciamento de Instancias

```typescript
// Listar todas as instancias (requer admin token)
const instances = await client.instance.listAll()

// Criar nova instancia
const newInstance = await client.instance.create({
  name: 'minha-instancia',
})

// Conectar instancia (gera QR Code)
const qr = await client.instance.connect('instance-token')

// Verificar status
const status = await client.instance.getStatus('instance-token')
```

### Envio de Mensagens

```typescript
// Texto
await client.send.text('token', {
  number: '5511999999999',
  text: 'Ola!',
})

// Imagem
await client.send.image('token', {
  number: '5511999999999',
  url: 'https://exemplo.com/foto.jpg',
  caption: 'Minha foto',
})

// Audio
await client.send.audio('token', {
  number: '5511999999999',
  url: 'https://exemplo.com/audio.mp3',
})

// Documento
await client.send.document('token', {
  number: '5511999999999',
  url: 'https://exemplo.com/doc.pdf',
  fileName: 'documento.pdf',
})

// Localizacao
await client.send.location('token', {
  number: '5511999999999',
  latitude: -23.5505,
  longitude: -46.6333,
  name: 'Sao Paulo',
})

// Enquete
await client.send.poll('token', {
  number: '5511999999999',
  name: 'Qual sua cor favorita?',
  options: [{ optionName: 'Azul' }, { optionName: 'Vermelho' }],
})
```

### Contatos

```typescript
// Verificar se numero tem WhatsApp
const check = await client.contact.checkNumber('token', {
  phone: '5511999999999',
})

// Bloquear contato
await client.contact.block('token', { number: '5511999999999' })
```

### Grupos

```typescript
// Criar grupo
const group = await client.group.create('token', {
  name: 'Meu Grupo',
  participants: ['5511999999999', '5511888888888'],
})

// Obter info do grupo
const info = await client.group.getInfo('token', { groupJid: 'grupo-id' })
```

### Webhooks

```typescript
// Configurar webhook
await client.webhook.set('token', {
  url: 'https://meusite.com/webhook',
  events: ['messages', 'connection'],
})

// Consultar webhook
const webhook = await client.webhook.get('token')
```

### Campanhas

```typescript
// Criar campanha
const campaign = await client.campaign.create('token', {
  name: 'Promocao',
  numbers: ['5511999999999'],
  message: 'Aproveite nossa oferta!',
})

// Pausar campanha
await client.campaign.pause('token', { campaignId: 'id' })
```

### Chatbot IA

```typescript
// Configurar chatbot
await client.chatbot.setConfig('token', { enabled: true })

// Criar agente
await client.chatbot.createAgent('token', {
  name: 'Assistente',
  instructions: 'Voce e um assistente de vendas.',
})
```

## Tratamento de Erros

```typescript
import { UazapiClient, UazapiError } from '@eziocm/uazapi'

try {
  await client.send.text('token', { number: '...', text: '...' })
} catch (error) {
  if (error instanceof UazapiError) {
    console.error('Status:', error.statusCode)  // 401, 404, etc.
    console.error('Path:', error.path)           // '/send/text'
    console.error('Method:', error.method)       // 'POST'
    console.error('Response:', error.response)   // corpo da resposta
  }
}
```

## TypeScript

O SDK inclui tipagem completa para todos os endpoints:

```typescript
import type {
  UazapiClientConfig,
  SendTextRequest,
  SendMessageResponse,
  InstanceData,
  WebhookPayload,
} from '@eziocm/uazapi'
```

## Factory e Singleton

```typescript
import { createUazapiClient, uazapiClient } from '@eziocm/uazapi'

// Singleton pre-configurado com variaveis de ambiente
await uazapiClient.send.text('token', { number: '...', text: '...' })

// Criar instancia customizada
const custom = createUazapiClient({
  baseUrl: 'https://outro.uazapi.com',
  timeout: 60000,
})
```

## Licenca

MIT
