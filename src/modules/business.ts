/**
 * UAZAPI SDK - Business Module
 *
 * Perfil comercial, catálogo de produtos e coleções do WhatsApp Business.
 *
 * @module business
 */

import type { HttpClient } from '../http-client'
import type {
  PostBusinessGetProfileRequest,
  PostBusinessGetProfileResponse,
  GetBusinessGetCategoriesResponse,
  PostBusinessUpdateProfileRequest,
  PostBusinessUpdateProfileResponse,
  GetCatalogRequest,
  GetCatalogResponse,
  PostBusinessCatalogInfoRequest,
  PostBusinessCatalogInfoResponse,
  PostBusinessCatalogSaveRequest,
  PostBusinessCatalogSaveResponse,
  PostBusinessCatalogDeleteRequest,
  PostBusinessCatalogDeleteResponse,
  PostBusinessCatalogShowRequest,
  PostBusinessCatalogShowResponse,
  PostBusinessCatalogHideRequest,
  PostBusinessCatalogHideResponse,
  ListBusinessCatalogCollectionsQuery,
  ListBusinessCatalogCollectionsResponse,
  CreateBusinessCatalogCollectionRequest,
  CreateBusinessCatalogCollectionResponse,
  UpdateBusinessCatalogCollectionRequest,
  UpdateBusinessCatalogCollectionResponse,
  DeleteBusinessCatalogCollectionResponse,
} from '../generated/aliases'

export class BusinessModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Obter o perfil comercial.
   *
   * Retorna os dados públicos do perfil comercial da conta conectada. Use para revisar descrição, endereço, categoria e meios de contato antes de atualizar.
   *
   * `POST /business/get/profile` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/postBusinessGetProfile.md
   */
  async getProfile(instanceToken: string, data: PostBusinessGetProfileRequest): Promise<PostBusinessGetProfileResponse> {
    return this.http.post<PostBusinessGetProfileResponse>('/business/get/profile', data, { authType: 'instance', instanceToken })
  }

  /**
   * Obter as categorias de negócios.
   *
   * Lista as categorias aceitas pelo perfil comercial. Use os identificadores retornados ao atualizar a categoria da empresa.
   *
   * `GET /business/get/categories` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getBusinessGetCategories.md
   */
  async getCategories(instanceToken: string): Promise<GetBusinessGetCategoriesResponse> {
    return this.http.get<GetBusinessGetCategoriesResponse>('/business/get/categories', { authType: 'instance', instanceToken })
  }

  /**
   * Atualizar o perfil comercial.
   *
   * Atualiza os dados do perfil comercial da conta do WhatsApp Business atualmente conectada. Todos os campos são opcionais; apenas os enviados serão atualizados.
   *
   * `POST /business/update/profile` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/postBusinessUpdateProfile.md
   */
  async updateProfile(instanceToken: string, data: PostBusinessUpdateProfileRequest): Promise<PostBusinessUpdateProfileResponse> {
    return this.http.post<PostBusinessUpdateProfileResponse>('/business/update/profile', data, { authType: 'instance', instanceToken })
  }

  /**
   * Listar os produtos do catálogo.
   *
   * Lista uma página de produtos do catálogo de um perfil comercial no WhatsApp.
   *
   * `POST /business/catalog/list` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getCatalog.md
   */
  async catalogList(instanceToken: string, data: GetCatalogRequest): Promise<GetCatalogResponse> {
    return this.http.post<GetCatalogResponse>('/business/catalog/list', data, { authType: 'instance', instanceToken })
  }

  /**
   * Obter informações de um produto do catálogo.
   *
   * Retorna os detalhes disponíveis de um produto do catálogo. Use o ID obtido na listagem de produtos para abrir ou revisar um item.
   *
   * `POST /business/catalog/info` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/postBusinessCatalogInfo.md
   */
  async catalogInfo(instanceToken: string, data: PostBusinessCatalogInfoRequest): Promise<PostBusinessCatalogInfoResponse> {
    return this.http.post<PostBusinessCatalogInfoResponse>('/business/catalog/info', data, { authType: 'instance', instanceToken })
  }

  /**
   * Criar ou editar um produto do catálogo.
   *
   * Cria um produto quando `id` não é informado ou atualiza o produto indicado. Os preços são strings de inteiros em milésimos da moeda (por exemplo, `19990` = R$ 19,99). `currency` é obrigatória quando há `price`, e `currency` ou `sale_price` sem `price` retornam 400. Envie `image_data` em base64 ou Data URL, ou uma `image_url` pública HTTPS para uma imagem nova. Para manter imagens já…
   *
   * `POST /business/catalog/save` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/postBusinessCatalogSave.md
   */
  async catalogSave(instanceToken: string, data: PostBusinessCatalogSaveRequest): Promise<PostBusinessCatalogSaveResponse> {
    return this.http.post<PostBusinessCatalogSaveResponse>('/business/catalog/save', data, { authType: 'instance', instanceToken })
  }

  /**
   * Deletar um produto do catálogo.
   *
   * Exclui um produto do catálogo comercial. Para retirá-lo da vitrine sem apagar, prefira a operação de ocultar.
   *
   * `POST /business/catalog/delete` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/postBusinessCatalogDelete.md
   */
  async catalogDelete(instanceToken: string, data: PostBusinessCatalogDeleteRequest): Promise<PostBusinessCatalogDeleteResponse> {
    return this.http.post<PostBusinessCatalogDeleteResponse>('/business/catalog/delete', data, { authType: 'instance', instanceToken })
  }

  /**
   * Mostrar um produto do catálogo.
   *
   * Torna um produto existente visível no catálogo comercial depois de revisar suas informações e disponibilidade.
   *
   * `POST /business/catalog/show` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/postBusinessCatalogShow.md
   */
  async catalogShow(instanceToken: string, data: PostBusinessCatalogShowRequest): Promise<PostBusinessCatalogShowResponse> {
    return this.http.post<PostBusinessCatalogShowResponse>('/business/catalog/show', data, { authType: 'instance', instanceToken })
  }

  /**
   * Ocultar um produto do catálogo.
   *
   * Retira temporariamente um produto da vitrine sem apagá-lo. O item pode ser exibido novamente pela operação correspondente.
   *
   * `POST /business/catalog/hide` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/postBusinessCatalogHide.md
   */
  async catalogHide(instanceToken: string, data: PostBusinessCatalogHideRequest): Promise<PostBusinessCatalogHideResponse> {
    return this.http.post<PostBusinessCatalogHideResponse>('/business/catalog/hide', data, { authType: 'instance', instanceToken })
  }

  /**
   * Listar coleções do catálogo.
   *
   * Lista as coleções do catálogo da instância autenticada. Para a primeira página, não informe `after`. Se a resposta trouxer `response.next`, copie o valor para `after` na próxima chamada. O cursor é opaco. Sem `response.next`, não há mais páginas.
   *
   * `GET /business/catalog/collection/list` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/listBusinessCatalogCollections.md
   */
  async listCollections(instanceToken: string, query?: ListBusinessCatalogCollectionsQuery): Promise<ListBusinessCatalogCollectionsResponse> {
    return this.http.get<ListBusinessCatalogCollectionsResponse>('/business/catalog/collection/list', { authType: 'instance', instanceToken, params: query })
  }

  /**
   * Criar coleção no catálogo.
   *
   * Cria uma coleção no catálogo da instância autenticada com produtos existentes. Use os IDs retornados pela listagem de produtos.
   *
   * `POST /business/catalog/collection/create` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/createBusinessCatalogCollection.md
   */
  async createCollection(instanceToken: string, data: CreateBusinessCatalogCollectionRequest): Promise<CreateBusinessCatalogCollectionResponse> {
    return this.http.post<CreateBusinessCatalogCollectionResponse>('/business/catalog/collection/create', data, { authType: 'instance', instanceToken })
  }

  /**
   * Editar coleção do catálogo.
   *
   * Altera apenas os campos enviados da coleção indicada pelo `id` da URL. Envie pelo menos uma alteração. `add_product_ids` adiciona produtos e `remove_product_ids` remove produtos da coleção sem apagá-los do catálogo.
   *
   * `PATCH /business/catalog/collection/{id}` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateBusinessCatalogCollection.md
   */
  async updateCollection(instanceToken: string, id: string, data: UpdateBusinessCatalogCollectionRequest): Promise<UpdateBusinessCatalogCollectionResponse> {
    return this.http.patch<UpdateBusinessCatalogCollectionResponse>(`/business/catalog/collection/${encodeURIComponent(id)}`, data, { authType: 'instance', instanceToken })
  }

  /**
   * Apagar coleção do catálogo.
   *
   * Apaga uma coleção da instância autenticada. Os produtos não são apagados do catálogo.
   *
   * `DELETE /business/catalog/collection/{id}` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/deleteBusinessCatalogCollection.md
   */
  async deleteCollection(instanceToken: string, id: string): Promise<DeleteBusinessCatalogCollectionResponse> {
    return this.http.delete<DeleteBusinessCatalogCollectionResponse>(`/business/catalog/collection/${encodeURIComponent(id)}`, undefined, { authType: 'instance', instanceToken })
  }
}
