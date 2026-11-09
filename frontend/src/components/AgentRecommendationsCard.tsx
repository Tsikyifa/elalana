import { useState, useEffect } from 'react'
import {
  Sparkle,
  CheckCircle,
  ArrowClockwise,
  ArrowSquareOut
} from '@phosphor-icons/react'
import {
  fetchPendingDecisions,
  executeAgentDecision,
  dismissAgentDecision,
  triggerAgentAnalysis,
  type AgentDecisionItem
} from '../api/agents.api'
import './AgentRecommendationsCard.css'

export function AgentRecommendationsCard() {
  const [decisions, setDecisions] = useState<AgentDecisionItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [actionMessage, setActionMessage] = useState<string | null>(null)

  const loadDecisions = async () => {
    try {
      setLoading(true)
      const data = await fetchPendingDecisions()
      setDecisions(data)
    } catch (err) {
      console.error('Erreur chargement recommandations:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadDecisions()
  }, [])

  const handleRunAnalysis = async () => {
    try {
      setIsAnalyzing(true)
      setActionMessage(null)
      const res = await triggerAgentAnalysis()
      if (res.success) {
        setActionMessage('Analyse terminée avec succès. Recommandations actualisées.')
        await loadDecisions()
      }
    } catch (err) {
      setActionMessage("Erreur lors de l'exécution de l'analyse.")
    } finally {
      setIsAnalyzing(false)
      setTimeout(() => setActionMessage(null), 4000)
    }
  }

  const handleApprove = async (id: string) => {
    try {
      const res = await executeAgentDecision(id)
      if (res.success) {
        // Retrouver le titre du marché avant de supprimer la décision de la liste
        const decision = decisions.find(d => d.id === id)
        const marcheTitle = decision?.target_title || undefined

        setDecisions(prev => prev.filter(d => d.id !== id))

        // Notifier le Header pour recharger les notifs et afficher un toast
        window.dispatchEvent(
          new CustomEvent('agent:decision_approved', { detail: { marcheTitle } })
        )

        setActionMessage('Action approuvée — le chef de projet a été notifié.')
        setTimeout(() => setActionMessage(null), 4500)
      }
    } catch (err) {
      console.error('Erreur validation action:', err)
    }
  }

  const handleDismiss = async (id: string) => {
    try {
      const res = await dismissAgentDecision(id)
      if (res.success) {
        setDecisions(prev => prev.filter(d => d.id !== id))
      }
    } catch (err) {
      console.error('Erreur rejet recommandation:', err)
    }
  }

  return (
    <div className="panel stats-panel agent-recommendations-panel">
      {/* En-tête sobre identique aux autres panneaux du Dashboard */}
      <div className="panel-header">
        <div className="panel-header__title">
          <span className="panel-header__icon">
            <Sparkle size={15} weight="regular" />
          </span>
          <h2>Aide à la décision — Recommandations ({decisions.length})</h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <button
            type="button"
            className="btn btn-outline agent-audit-btn"
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
            title="Lancer l'audit automatique des chantiers"
          >
            <ArrowClockwise
              size={14}
              className={isAnalyzing ? 'agent-spin' : ''}
            />
            <span>{isAnalyzing ? 'Audit en cours…' : 'Actualiser l’audit'}</span>
          </button>
        </div>
      </div>

      {actionMessage && (
        <div className="agent-feedback-alert">
          <CheckCircle size={16} weight="fill" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Tableau sobre et aligné avec l'identité visuelle d'ELALANA */}
      <div className="table-card compact-table">
        <table>
          <thead>
            <tr>
              <th style={{ minWidth: 200 }}>Marché & Localisation</th>
              <th style={{ minWidth: 250 }}>Anomalie constatée (Diagnostic)</th>
              <th style={{ minWidth: 280 }}>Action recommandée</th>
              <th style={{ minWidth: 130 }}>Titulaire</th>
              <th style={{ width: 140, textAlign: 'center' }}>Décision</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--muted)' }}>
                  Chargement des recommandations…
                </td>
              </tr>
            ) : decisions.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--muted)' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--success)', fontWeight: 500 }}>
                    <CheckCircle size={16} weight="fill" />
                    <span>Aucune anomalie critique en attente. Tous les chantiers respectent les jalons contractuels.</span>
                  </div>
                </td>
              </tr>
            ) : (
              decisions.map((item) => {
                const isRetard = item.agent_name === 'retard'
                return (
                  <tr key={item.id}>
                    <td>
                      <div className="agent-target-cell">
                        <strong className="agent-target-name">
                          {item.target_title || `Marché #${item.target_id.slice(0, 8)}`}
                        </strong>
                        <div className="agent-target-sub">
                          {item.target_axe && <span>Axe : {item.target_axe}</span>}
                        </div>
                        <span
                          className={`badge ${isRetard ? 'badge-danger' : 'badge-warning'}`}
                          style={{ marginTop: 4 }}
                        >
                          {isRetard ? 'Retard' : 'Budget'}
                        </span>
                      </div>
                    </td>

                    <td>
                      <p className="agent-reasoning-cell">{item.reasoning}</p>
                    </td>

                    <td>
                      <p className="agent-action-cell">{item.action_taken}</p>
                    </td>

                    <td>
                      <span className="agent-titulaire-cell">{item.target_titulaire || '—'}</span>
                    </td>

                    <td style={{ textAlign: 'center' }}>
                      <div className="agent-actions-cell">
                        <button
                          type="button"
                          className="btn btn-primary agent-btn-sm"
                          onClick={() => handleApprove(item.id)}
                          title="Valider cette action"
                        >
                          Approuver
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost agent-btn-sm"
                          onClick={() => handleDismiss(item.id)}
                          title="Ignorer cette recommandation"
                        >
                          Ignorer
                        </button>
                        <a
                          href={`#/travaux/detail/${item.target_id}`}
                          className="btn btn-ghost agent-btn-icon"
                          title="Consulter la fiche marché"
                        >
                          <ArrowSquareOut size={14} />
                        </a>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
