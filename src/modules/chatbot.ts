/**
 * UAZAPI SDK - Chatbot Module
 *
 * Gerenciamento de chatbot IA: configuração, agentes, triggers,
 * bases de conhecimento, funções API.
 *
 * v2: paths mudaram de /chatbot/* para /agent/*, /trigger/*, /knowledge/*, /function/*
 *
 * @module chatbot
 */

import type { HttpClient } from '../http-client'
import type {
  ChatbotConfig,
  SetChatbotConfigRequest,
  ChatbotAgent,
  CreateChatbotAgentRequest,
  KnowledgeBase,
  CreateKnowledgeBaseRequest,
  ChatbotTrigger,
  EditTriggerRequest,
  ChatbotFunction,
  EditFunctionRequest,
  UpdateChatbotSettingsRequest,
} from '../types'

export class ChatbotModule {
  constructor(private readonly http: HttpClient) {}

  // ---------------------------------------------------------------------------
  // Configuração
  // ---------------------------------------------------------------------------

  /** Obtém a configuração atual do chatbot. */
  async getConfig(instanceToken: string): Promise<ChatbotConfig> {
    return this.http.get<ChatbotConfig>('/instance/status', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Define a configuração do chatbot. v2: POST /instance/updatechatbotsettings */
  async setConfig(
    instanceToken: string,
    data: SetChatbotConfigRequest | UpdateChatbotSettingsRequest
  ): Promise<void> {
    await this.http.post<void>(
      '/instance/updatechatbotsettings',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Agentes IA
  // ---------------------------------------------------------------------------

  /** Lista todos os agentes IA. v2: GET /agent/list */
  async listAgents(instanceToken: string): Promise<ChatbotAgent[]> {
    return this.http.get<ChatbotAgent[]>('/agent/list', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Cria ou edita um agente IA. v2: POST /agent/edit */
  async createAgent(instanceToken: string, data: CreateChatbotAgentRequest): Promise<ChatbotAgent> {
    return this.http.post<ChatbotAgent>(
      '/agent/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Edita um agente IA existente. v2: POST /agent/edit */
  async editAgent(
    instanceToken: string,
    data: CreateChatbotAgentRequest & { id?: string }
  ): Promise<ChatbotAgent> {
    return this.http.post<ChatbotAgent>(
      '/agent/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Triggers
  // ---------------------------------------------------------------------------

  /** Lista todos os triggers do chatbot. v2: GET /trigger/list */
  async listTriggers(instanceToken: string): Promise<ChatbotTrigger[]> {
    return this.http.get<ChatbotTrigger[]>('/trigger/list', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Cria ou edita um trigger. v2: POST /trigger/edit */
  async editTrigger(instanceToken: string, data: EditTriggerRequest): Promise<ChatbotTrigger> {
    return this.http.post<ChatbotTrigger>(
      '/trigger/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Base de Conhecimento
  // ---------------------------------------------------------------------------

  /** Lista todas as bases de conhecimento. v2: GET /knowledge/list */
  async listKnowledgeBases(instanceToken: string): Promise<KnowledgeBase[]> {
    return this.http.get<KnowledgeBase[]>('/knowledge/list', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Cria ou edita uma base de conhecimento. v2: POST /knowledge/edit */
  async createKnowledgeBase(instanceToken: string, data: CreateKnowledgeBaseRequest): Promise<KnowledgeBase> {
    return this.http.post<KnowledgeBase>(
      '/knowledge/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  /** Edita uma base de conhecimento existente. v2: POST /knowledge/edit */
  async editKnowledgeBase(
    instanceToken: string,
    data: CreateKnowledgeBaseRequest & { id?: string }
  ): Promise<KnowledgeBase> {
    return this.http.post<KnowledgeBase>(
      '/knowledge/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }

  // ---------------------------------------------------------------------------
  // Funções API
  // ---------------------------------------------------------------------------

  /** Lista todas as funções API. v2: GET /function/list */
  async listFunctions(instanceToken: string): Promise<ChatbotFunction[]> {
    return this.http.get<ChatbotFunction[]>('/function/list', {
      authType: 'instance',
      instanceToken,
    })
  }

  /** Cria ou edita uma função API. v2: POST /function/edit */
  async editFunction(instanceToken: string, data: EditFunctionRequest): Promise<ChatbotFunction> {
    return this.http.post<ChatbotFunction>(
      '/function/edit',
      data as unknown as Record<string, unknown>,
      { authType: 'instance', instanceToken }
    )
  }
}
