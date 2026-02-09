/**
 * UAZAPI SDK - Business Module
 *
 * Gerenciamento de perfil comercial e catálogo WhatsApp Business.
 *
 * @module business
 */

import type { HttpClient } from '../http-client'
import type {
  BusinessProfile,
  BusinessCategory,
  GetBusinessProfileRequest,
  UpdateBusinessProfileRequest,
  CatalogProduct,
  CatalogListRequest,
  CatalogInfoRequest,
  CatalogDeleteRequest,
  CatalogVisibilityRequest,
} from '../types'

export class BusinessModule {
  constructor(private readonly http: HttpClient) {}

  // ---------------------------------------------------------------------------
  // Perfil Comercial
  // ---------------------------------------------------------------------------

  /** Obtém perfil comercial de um contato business. POST /business/get/profile */
  async getProfile(instanceToken: string, data: GetBusinessProfileRequest): Promise<BusinessProfile> {
    return this.http.post<BusinessProfile>(
      '/business/get/profile',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Obtém categorias de negócios disponíveis. GET /business/get/categories */
  async getCategories(instanceToken: string): Promise<BusinessCategory[]> {
    return this.http.get<BusinessCategory[]>('/business/get/categories', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Atualiza o perfil comercial. POST /business/update/profile */
  async updateProfile(instanceToken: string, data: UpdateBusinessProfileRequest): Promise<void> {
    await this.http.post<void>(
      '/business/update/profile',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Catálogo
  // ---------------------------------------------------------------------------

  /** Lista produtos do catálogo. POST /business/catalog/list */
  async catalogList(instanceToken: string, data?: CatalogListRequest): Promise<CatalogProduct[]> {
    return this.http.post<CatalogProduct[]>(
      '/business/catalog/list',
      (data ?? {}) as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Obtém informações de um produto. POST /business/catalog/info */
  async catalogInfo(instanceToken: string, data: CatalogInfoRequest): Promise<CatalogProduct> {
    return this.http.post<CatalogProduct>(
      '/business/catalog/info',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Deleta produtos do catálogo. POST /business/catalog/delete */
  async catalogDelete(instanceToken: string, data: CatalogDeleteRequest): Promise<void> {
    await this.http.post<void>(
      '/business/catalog/delete',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Mostra produtos no catálogo (torna visíveis). POST /business/catalog/show */
  async catalogShow(instanceToken: string, data: CatalogVisibilityRequest): Promise<void> {
    await this.http.post<void>(
      '/business/catalog/show',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Oculta produtos do catálogo. POST /business/catalog/hide */
  async catalogHide(instanceToken: string, data: CatalogVisibilityRequest): Promise<void> {
    await this.http.post<void>(
      '/business/catalog/hide',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
