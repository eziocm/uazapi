import { describe, it, expect } from 'vitest'
import { UazapiClient } from '../src/uazapi-client'
import { createUazapiClient, uazapiClient } from '../src/index'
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
} from '../src/modules'

describe('UazapiClient', () => {
  const client = new UazapiClient({
    baseUrl: 'https://test.uazapi.com',
    adminToken: 'test-token',
  })

  it('initializes all 16 modules', () => {
    expect(client.instance).toBeInstanceOf(InstanceModule)
    expect(client.send).toBeInstanceOf(SendModule)
    expect(client.message).toBeInstanceOf(MessageModule)
    expect(client.contact).toBeInstanceOf(ContactModule)
    expect(client.group).toBeInstanceOf(GroupModule)
    expect(client.chat).toBeInstanceOf(ChatModule)
    expect(client.webhook).toBeInstanceOf(WebhookModule)
    expect(client.label).toBeInstanceOf(LabelModule)
    expect(client.campaign).toBeInstanceOf(CampaignModule)
    expect(client.chatbot).toBeInstanceOf(ChatbotModule)
    expect(client.proxy).toBeInstanceOf(ProxyModule)
    expect(client.profile).toBeInstanceOf(ProfileModule)
    expect(client.business).toBeInstanceOf(BusinessModule)
    expect(client.call).toBeInstanceOf(CallModule)
    expect(client.quickReply).toBeInstanceOf(QuickReplyModule)
    expect(client.chatwoot).toBeInstanceOf(ChatwootModule)
  })
})

describe('createUazapiClient', () => {
  it('creates a valid UazapiClient instance', () => {
    const client = createUazapiClient({
      baseUrl: 'https://custom.uazapi.com',
    })
    expect(client).toBeInstanceOf(UazapiClient)
  })

  it('works without arguments (uses env defaults)', () => {
    const client = createUazapiClient()
    expect(client).toBeInstanceOf(UazapiClient)
  })
})

describe('uazapiClient singleton', () => {
  it('is an instance of UazapiClient', () => {
    expect(uazapiClient).toBeInstanceOf(UazapiClient)
  })
})
