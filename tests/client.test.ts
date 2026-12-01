import { describe, it, expect } from 'vitest'
import { UazapiClient } from '../src/uazapi-client'
import { createUazapiClient, uazapiClient, DEFAULT_BASE_URL } from '../src/index'
import * as modules from '../src/modules'

const MODULES: [keyof UazapiClient, keyof typeof modules][] = [
  ['admin', 'AdminModule'],
  ['instance', 'InstanceModule'],
  ['proxy', 'ProxyModule'],
  ['profile', 'ProfileModule'],
  ['send', 'SendModule'],
  ['message', 'MessageModule'],
  ['group', 'GroupModule'],
  ['newsletter', 'NewsletterModule'],
  ['webhook', 'WebhookModule'],
  ['sse', 'SseModule'],
  ['campaign', 'CampaignModule'],
  ['chat', 'ChatModule'],
  ['contact', 'ContactModule'],
  ['lead', 'LeadModule'],
  ['label', 'LabelModule'],
  ['call', 'CallModule'],
  ['chatwoot', 'ChatwootModule'],
  ['business', 'BusinessModule'],
  ['quickReply', 'QuickReplyModule'],
]

describe('UazapiClient', () => {
  const client = new UazapiClient({
    baseUrl: 'https://test.uazapi.com',
    adminToken: 'test-token',
  })

  it.each(MODULES)('client.%s é um %s', (prop, cls) => {
    expect(client[prop]).toBeInstanceOf(modules[cls] as unknown as new (...a: never[]) => unknown)
  })

  it('expõe o HttpClient subjacente', () => {
    expect(client.http.baseUrl).toBe('https://test.uazapi.com')
  })
})

describe('createUazapiClient', () => {
  it('creates a valid UazapiClient instance', () => {
    const client = createUazapiClient({ baseUrl: 'https://custom.uazapi.com' })
    expect(client).toBeInstanceOf(UazapiClient)
    expect(client.http.baseUrl).toBe('https://custom.uazapi.com')
  })

  it('works without arguments (uses env defaults)', () => {
    expect(createUazapiClient()).toBeInstanceOf(UazapiClient)
  })

  it('usa o placeholder DEFAULT_BASE_URL sem baseUrl nem UAZAPI_URL', () => {
    const prev = process.env.UAZAPI_URL
    delete process.env.UAZAPI_URL
    try {
      expect(createUazapiClient().http.baseUrl).toBe(DEFAULT_BASE_URL)
      expect(DEFAULT_BASE_URL).toBe('https://[SERVER].uazapi.com')
    } finally {
      if (prev !== undefined) process.env.UAZAPI_URL = prev
    }
  })
})

describe('uazapiClient singleton', () => {
  it('is an instance of UazapiClient', () => {
    expect(uazapiClient).toBeInstanceOf(UazapiClient)
  })
})
