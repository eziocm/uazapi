/**
 * UAZAPI SDK - Proxy Module
 *
 * Gerenciamento de proxy para conexão WhatsApp.
 *
 * @module proxy
 */

import type { HttpClient } from '../http-client'
import type { ProxyConfig, SetProxyRequest } from '../types'

export class ProxyModule {
  constructor(private readonly http: HttpClient) {}

  /** Obtém a configuração de proxy da instância. GET /instance/proxy */
  async get(instanceToken: string): Promise<ProxyConfig> {
    return this.http.get<ProxyConfig>('/instance/proxy', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Configura ou altera o proxy da instância. POST /instance/proxy */
  async set(instanceToken: string, data: SetProxyRequest): Promise<void> {
    await this.http.post<void>(
      '/instance/proxy',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Remove o proxy da instância. DELETE /instance/proxy */
  async remove(instanceToken: string): Promise<void> {
    await this.http.delete<void>('/instance/proxy', undefined, {
      authType: 'instance',
      instanceToken,
    })
  }
}
