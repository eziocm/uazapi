/**
 * UAZAPI SDK - Admin Module
 *
 * Administração do servidor: status, reinício e rotação do admin token.
 *
 * @module admin
 */

import type { HttpClient } from '../http-client'
import type {
  GetServerStatusResponse,
  PostAdminRestartResponse,
  RotateAdminTokenResponse,
} from '../generated/aliases'

export class AdminModule {
  constructor(private readonly http: HttpClient) {}

  /**
   * Consultar status do servidor.
   *
   * Retorna a versão em execução, a distribuição das instâncias por estado e um resumo da saúde do servidor. Este endpoint é público e não exige token.
   *
   * `GET /status` · **Auth:** `nenhuma`
   * @see https://docs.uazapi.com/reference/getServerStatus.md
   */
  async serverStatus(): Promise<GetServerStatusResponse> {
    return this.http.get<GetServerStatusResponse>('/status', { authType: 'none' })
  }

  /**
   * Reiniciar a aplicação.
   *
   * Reinicia toda a aplicação para forçar a reconexão de todas as instâncias de uma vez.
   *
   * `POST /admin/restart` · **Auth:** `admintoken`
   * @see https://docs.uazapi.com/reference/postAdminRestart.md
   */
  async restart(): Promise<PostAdminRestartResponse> {
    return this.http.post<PostAdminRestartResponse>('/admin/restart', undefined, { authType: 'admin' })
  }

  /**
   * Rotacionar admin token.
   *
   * Gera um novo `admintoken`. Use o token atual no header e guarde o token retornado.
   *
   * `POST /admin/token/rotate` · **Auth:** `admintoken`
   * @see https://docs.uazapi.com/reference/rotateAdminToken.md
   */
  async rotateToken(): Promise<RotateAdminTokenResponse> {
    return this.http.post<RotateAdminTokenResponse>('/admin/token/rotate', undefined, { authType: 'admin' })
  }
}
