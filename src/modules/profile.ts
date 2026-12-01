/**
 * UAZAPI SDK - Profile Module
 *
 * Nome e imagem do perfil do WhatsApp.
 *
 * @module profile
 */

import type { HttpClient } from '../http-client'
import type {
  UpdateProfileNameRequest,
  UpdateProfileNameResponse,
  UpdateProfileImageRequest,
  UpdateProfileImageResponse,
} from '../generated/aliases'

export class ProfileModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Altera o nome do perfil do WhatsApp.
   *
   * Altera o nome de exibição do perfil da conta do WhatsApp atualmente conectada.
   *
   * `POST /profile/name` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateProfileName.md
   */
  async setName(instanceToken: string, data: UpdateProfileNameRequest): Promise<UpdateProfileNameResponse> {
    return this.http.post<UpdateProfileNameResponse>('/profile/name', data, { authType: 'instance', instanceToken })
  }

  /**
   * Altera a imagem do perfil do WhatsApp.
   *
   * Altera a imagem de perfil da conta do WhatsApp atualmente conectada.
   *
   * `POST /profile/image` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateProfileImage.md
   */
  async setImage(instanceToken: string, data: UpdateProfileImageRequest): Promise<UpdateProfileImageResponse> {
    return this.http.post<UpdateProfileImageResponse>('/profile/image', data, { authType: 'instance', instanceToken })
  }
}
