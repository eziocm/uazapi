/**
 * UAZAPI SDK - Proxy Module
 *
 * Proxy da instância e catálogo de regiões do proxy gerenciado.
 *
 * @module proxy
 */

import type { HttpClient } from '../http-client'
import type {
  GetProxyConfigResponse,
  UpdateProxyConfigRequest,
  UpdateProxyConfigResponse,
  ListRegionCountriesResponse,
  ListRegionCitiesQuery,
  ListRegionCitiesResponse,
} from '../generated/aliases'

export class ProxyModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Obter configuração de proxy da instância.
   *
   * Mostra a configuração desejada e a rota de conexão usada pela instância no momento. Use para confirmar se o proxy escolhido está ativo ou se uma rota alternativa foi aplicada para preservar a conexão.
   *
   * `GET /instance/proxy` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/getProxyConfig.md
   */
  async get(instanceToken: string): Promise<GetProxyConfigResponse> {
    return this.http.get<GetProxyConfigResponse>('/instance/proxy', { authType: 'instance', instanceToken })
  }

  /**
   * Configurar ou alterar o proxy.
   *
   * Define explicitamente um dos três estados aceitos: - `mode=custom`: usa um proxy próprio informado em `proxy_url`; - `mode=internal`: usa a infraestrutura interna; ou - `mode=none`: conexão direta, permitida apenas com `confirm_no_proxy=true`.
   *
   * `POST /instance/proxy` · **Auth:** `token`
   * @see https://docs.uazapi.com/reference/updateProxyConfig.md
   */
  async set(instanceToken: string, data: UpdateProxyConfigRequest): Promise<UpdateProxyConfigResponse> {
    return this.http.post<UpdateProxyConfigResponse>('/instance/proxy', data, { authType: 'instance', instanceToken })
  }

  /**
   * Proxy Interno - Listar países disponíveis.
   *
   * Retorna a lista de países aceitos pelo campo `proxy_managed_country` de `POST /instance/create` e `POST /instance/connect`.
   *
   * `GET /proxy-managed/countries` · **Auth:** `nenhuma`
   * @see https://docs.uazapi.com/reference/listRegionCountries.md
   */
  async listCountries(): Promise<ListRegionCountriesResponse> {
    return this.http.get<ListRegionCountriesResponse>('/proxy-managed/countries', { authType: 'none' })
  }

  /**
   * Proxy Interno - Listar cidades disponíveis.
   *
   * Retorna a lista de cidades disponíveis para uso nos campos `proxy_managed_country`, `proxy_managed_state` e `proxy_managed_city` dos endpoints `POST /instance/create` e `POST /instance/connect`.
   *
   * `GET /proxy-managed/cities` · **Auth:** `nenhuma`
   * @see https://docs.uazapi.com/reference/listRegionCities.md
   */
  async listCities(query?: ListRegionCitiesQuery): Promise<ListRegionCitiesResponse> {
    return this.http.get<ListRegionCitiesResponse>('/proxy-managed/cities', { authType: 'none', params: query })
  }
}
