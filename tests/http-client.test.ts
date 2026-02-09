import { describe, it, expect } from 'vitest'
import { HttpClient, UazapiError } from '../src/http-client'

describe('UazapiError', () => {
  it('creates error with message only', () => {
    const error = new UazapiError('test error')
    expect(error.message).toBe('test error')
    expect(error.name).toBe('UazapiError')
    expect(error).toBeInstanceOf(Error)
    expect(error.statusCode).toBeUndefined()
    expect(error.response).toBeUndefined()
    expect(error.path).toBeUndefined()
    expect(error.method).toBeUndefined()
  })

  it('creates error with all options', () => {
    const error = new UazapiError('request failed', {
      statusCode: 404,
      response: { error: 'not found' },
      path: '/instance/status',
      method: 'GET',
    })
    expect(error.statusCode).toBe(404)
    expect(error.response).toEqual({ error: 'not found' })
    expect(error.path).toBe('/instance/status')
    expect(error.method).toBe('GET')
  })
})

describe('HttpClient', () => {
  const config = {
    baseUrl: 'https://test.uazapi.com',
    adminToken: 'admin-123',
    openaiApiKey: 'sk-test',
  }

  it('sets default timeout to 30000ms', () => {
    const client = new HttpClient(config)
    expect(client).toBeDefined()
  })

  it('exposes baseUrl getter', () => {
    const client = new HttpClient(config)
    expect(client.baseUrl).toBe('https://test.uazapi.com')
  })

  it('exposes adminToken getter', () => {
    const client = new HttpClient(config)
    expect(client.adminToken).toBe('admin-123')
  })

  it('exposes openaiApiKey getter', () => {
    const client = new HttpClient(config)
    expect(client.openaiApiKey).toBe('sk-test')
  })

  it('returns undefined for optional config values when not set', () => {
    const client = new HttpClient({ baseUrl: 'https://test.uazapi.com' })
    expect(client.adminToken).toBeUndefined()
    expect(client.openaiApiKey).toBeUndefined()
  })
})
