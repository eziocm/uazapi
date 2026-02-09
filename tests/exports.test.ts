import { describe, it, expect } from 'vitest'
import * as uazapi from '../src/index'

describe('Package exports', () => {
  it('exports UazapiClient class', () => {
    expect(uazapi.UazapiClient).toBeDefined()
    expect(typeof uazapi.UazapiClient).toBe('function')
  })

  it('exports HttpClient class', () => {
    expect(uazapi.HttpClient).toBeDefined()
    expect(typeof uazapi.HttpClient).toBe('function')
  })

  it('exports UazapiError class', () => {
    expect(uazapi.UazapiError).toBeDefined()
    expect(typeof uazapi.UazapiError).toBe('function')
  })

  it('exports factory function', () => {
    expect(typeof uazapi.createUazapiClient).toBe('function')
  })

  it('exports singleton instance', () => {
    expect(uazapi.uazapiClient).toBeDefined()
    expect(uazapi.uazapiClient).toBeInstanceOf(uazapi.UazapiClient)
  })

  it('exports all 16 module classes', () => {
    expect(uazapi.InstanceModule).toBeDefined()
    expect(uazapi.SendModule).toBeDefined()
    expect(uazapi.MessageModule).toBeDefined()
    expect(uazapi.ContactModule).toBeDefined()
    expect(uazapi.GroupModule).toBeDefined()
    expect(uazapi.ChatModule).toBeDefined()
    expect(uazapi.WebhookModule).toBeDefined()
    expect(uazapi.LabelModule).toBeDefined()
    expect(uazapi.CampaignModule).toBeDefined()
    expect(uazapi.ChatbotModule).toBeDefined()
    expect(uazapi.ProxyModule).toBeDefined()
    expect(uazapi.ProfileModule).toBeDefined()
    expect(uazapi.BusinessModule).toBeDefined()
    expect(uazapi.CallModule).toBeDefined()
    expect(uazapi.QuickReplyModule).toBeDefined()
    expect(uazapi.ChatwootModule).toBeDefined()
  })

  it('exports legacy UAZAPIError alias', () => {
    expect(uazapi.UAZAPIError).toBe(uazapi.UazapiError)
  })
})
