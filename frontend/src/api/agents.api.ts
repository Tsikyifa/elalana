import { apiGet, apiPost } from './client'

export type AgentDecisionItem = {
  id: string
  agent_name: string
  decision_type: string
  target_model: string
  target_id: string
  reasoning: string
  action_taken: string | null
  executed: boolean
  executed_at: string | null
  created_at: string
  target_title?: string | null
  target_axe?: string | null
  target_titulaire?: string | null
}

export type AnalysisResult = {
  success: boolean
  message: string
  resultats: {
    retard: any
    budget: any
    alerte: any
  }
}

export async function fetchPendingDecisions(): Promise<AgentDecisionItem[]> {
  return apiGet<AgentDecisionItem[]>('/agents/decisions/?executed=false')
}

export async function executeAgentDecision(id: string): Promise<{ success: boolean; message: string }> {
  return apiPost<{ success: boolean; message: string }>(`/agents/decisions/${id}/execute/`, {})
}

export async function dismissAgentDecision(id: string): Promise<{ success: boolean; message: string }> {
  return apiPost<{ success: boolean; message: string }>(`/agents/decisions/${id}/dismiss/`, {})
}

export async function triggerAgentAnalysis(): Promise<AnalysisResult> {
  return apiPost<AnalysisResult>('/agents/analyze/', {})
}

