/**
 * UAZAPI SDK - Profile Module
 *
 * Gerenciamento do perfil WhatsApp: nome e imagem.
 *
 * @module profile
 */

import type { HttpClient } from '../http-client'
import type { SetProfileNameRequest, SetProfileImageRequest } from '../types'

export class ProfileModule {
  constructor(private readonly http: HttpClient) {}

  /** Altera o nome do perfil WhatsApp. POST /profile/name */
  async setName(instanceToken: string, data: SetProfileNameRequest): Promise<void> {
    await this.http.post<void>(
      '/profile/name',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Altera a imagem do perfil WhatsApp. POST /profile/image */
  async setImage(instanceToken: string, data: SetProfileImageRequest): Promise<void> {
    await this.http.post<void>(
      '/profile/image',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
