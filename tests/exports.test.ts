import { describe, it, expect } from 'vitest'
import * as uazapi from '../src/index'

describe('Package exports', () => {
  it('exports core classes and factories', () => {
    expect(typeof uazapi.UazapiClient).toBe('function')
    expect(typeof uazapi.HttpClient).toBe('function')
    expect(typeof uazapi.UazapiError).toBe('function')
    expect(typeof uazapi.createUazapiClient).toBe('function')
    expect(uazapi.uazapiClient).toBeInstanceOf(uazapi.UazapiClient)
  })

  it('exports all 19 module classes', () => {
    const names = [
      'AdminModule', 'InstanceModule', 'ProxyModule', 'ProfileModule', 'SendModule',
      'MessageModule', 'GroupModule', 'NewsletterModule', 'WebhookModule', 'SseModule',
      'CampaignModule', 'ChatModule', 'ContactModule', 'LeadModule', 'LabelModule',
      'CallModule', 'ChatwootModule', 'BusinessModule', 'QuickReplyModule',
    ] as const
    for (const n of names) expect(typeof uazapi[n]).toBe('function')
  })

  it('exports webhook helpers', () => {
    expect(uazapi.WEBHOOK_EVENTS).toContain('messages')
    expect(typeof uazapi.isWebhookEvent).toBe('function')
    expect(typeof uazapi.parseEventStream).toBe('function')
  })

  it('exports legacy UAZAPIError alias', () => {
    expect(uazapi.UAZAPIError).toBe(uazapi.UazapiError)
  })
})
