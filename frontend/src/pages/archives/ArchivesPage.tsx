import { useEffect, useState } from 'react'
import { Archive as ArchiveIcon, ArrowCounterClockwise, Trash, ArrowClockwise, Funnel, CheckCircle } from '@phosphor-icons/react'
import { archivesApi, type Archive } from '../../api/archives.api'
import '../../styles/components.css'

const MODEL_LABELS: Record<string, string> = {
  Marche: 'Marché',
  Avancement: 'Avancement',
  OS: 'Ordre de Service',
  MediaAvancement: 'Média d\'Avancement',
  Notification: 'Notification',
}

const MODEL_COLORS: Record<string, string> = {
  Marche: '#3b82f6',
  Avancement: '#22c55e',
  OS: '#8b5cf6',
  MediaAvancement: '#f59e0b',
  Notification: '#6b7280',
}

export function ArchivesPage() {
  const [archives, setArchives] = useState<Archive[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [modelFilter, setModelFilter] = useState('')
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [restoringId, setRestoringId] = useState<number | null>(null)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const loadArchives = async () => {
    setLoading(true)
    setError(null)
    try {
      const params: { model?: string; page?: number } = {}
      if (modelFilter) params.model = modelFilter
      if (page > 1) params.page = page

      const response = await archivesApi.list(params)
      console.log('Archives API response:', response)
      
      // L'API peut renvoyer soit {results: [...]} soit directement [...]
      const results = Array.isArray(response) ? response : (response.results || [])
      console.log('Archives results:', results)
      
      // Filtrer pour ne pas afficher les archives déjà restaurées
      const nonRestored = results.filter((archive: Archive) => !archive.restored)
      
      setArchives(nonRestored)
      setTotalCount(Array.isArray(response) ? nonRestored.length : (response.count || 0))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible de charger les archives.'
      setError(message)
      console.error('Erreur chargement archives:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadArchives()
  }, [modelFilter, page])

  const handleRestore = async (id: number) => {
    setRestoringId(id)
    setError(null)
    setSuccess(null)
    try {
      await archivesApi.restore(id)
      setSuccess('L\'objet a été restauré avec succès')
      loadArchives()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur lors de la restauration.'
      setError(message)
    } finally {
      setRestoringId(null)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer définitivement cette archive ? Cette action est irréversible.')) {
      return
    }

    setDeletingId(id)
    setError(null)
    setSuccess(null)
    try {
      await archivesApi.delete(id)
      setSuccess('L\'archive a été supprimée définitivement')
      loadArchives()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur lors de la suppression.'
      setError(message)
    } finally {
      setDeletingId(null)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div style={{ padding: '0 18px 18px' }}>
      {/* Header */}
      <div className="app-header" style={{ margin: '0 0 16px' }}>
        <div className="app-header__left">
          <div className="app-header__eyebrow">Historique</div>
          <h2>Archives</h2>
        </div>
        <div className="app-header__right">
          <button
            onClick={loadArchives}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              background: 'var(--primary)',
              color: 'var(--on-primary)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              fontSize: '0.85rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.2s ease, border-color 0.2s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'var(--primary-hover)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'var(--primary)'
            }}
          >
            <ArrowClockwise size={18} />
            Actualiser
          </button>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div style={{
          marginBottom: '16px',
          padding: '14px 16px',
          background: 'rgba(239, 68, 68, 0.08)',
          border: '1px solid rgba(239, 68, 68, 0.25)',
          borderRadius: '12px',
          color: 'var(--danger)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <span style={{ fontSize: '1.2rem' }}>⚠️</span>
          {error}
        </div>
      )}

      {success && (
        <div style={{
          marginBottom: '16px',
          padding: '14px 16px',
          background: 'rgba(34, 197, 94, 0.08)',
          border: '1px solid rgba(34, 197, 94, 0.25)',
          borderRadius: '12px',
          color: 'var(--success)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <CheckCircle size={20} />
          {success}
        </div>
      )}

      {/* Card */}
      <div className="panel" style={{ padding: '0' }}>
        {/* Filter */}
        <div style={{
          padding: '16px 18px',
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Funnel size={18} style={{ color: 'var(--muted)' }} />
            <label htmlFor="model-filter" style={{
              fontSize: '0.85rem',
              fontWeight: '600',
              color: 'var(--text-2)',
              margin: '0',
            }}>
              Filtrer par modèle :
            </label>
          </div>
          <select
            id="model-filter"
            value={modelFilter}
            onChange={(e) => {
              setModelFilter(e.target.value)
              setPage(1)
            }}
            style={{
              padding: '8px 12px',
              background: 'var(--panel)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              color: 'var(--text)',
              fontSize: '0.85rem',
              minWidth: '200px',
              cursor: 'pointer',
            }}
          >
            <option value="">Tous les modèles</option>
            {Object.entries(MODEL_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div style={{ padding: '18px' }}>
          {loading ? (
            <div style={{
              textAlign: 'center',
              padding: '48px 18px',
              color: 'var(--muted)',
            }}>
              <div style={{
                display: 'inline-block',
                width: '32px',
                height: '32px',
                border: '3px solid var(--border)',
                borderTopColor: 'var(--primary)',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
              }}></div>
              <p style={{ marginTop: '12px', margin: '12px 0 0 0' }}>Chargement...</p>
            </div>
          ) : !archives || archives.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '48px 18px',
              color: 'var(--muted)',
            }}>
              <ArchiveIcon size={48} style={{ marginBottom: '12px', color: 'var(--muted-soft)' }} />
              <p style={{ margin: '0' }}>Aucune archive trouvée</p>
            </div>
          ) : (
            <div className="compact-table" style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Modèle</th>
                    <th>ID</th>
                    <th>Archivé par</th>
                    <th>Date</th>
                    <th>Raison</th>
                    <th>Statut</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {archives.map((archive) => (
                    <tr key={archive.id}>
                      <td>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          background: `${MODEL_COLORS[archive.model_name] || '#6b7280'}15`,
                          color: MODEL_COLORS[archive.model_name] || '#6b7280',
                        }}>
                          {MODEL_LABELS[archive.model_name] || archive.model_name}
                        </span>
                      </td>
                      <td style={{
                        fontFamily: 'monospace',
                        color: 'var(--muted)',
                        fontSize: '0.85rem',
                      }}>{archive.model_id}</td>
                      <td>{archive.archived_by_username || 'Système'}</td>
                      <td style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{formatDate(archive.archived_at)}</td>
                      <td style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{archive.reason || '-'}</td>
                      <td>
                        {archive.restored ? (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '4px 10px',
                            borderRadius: '999px',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            background: 'rgba(34, 197, 94, 0.1)',
                            color: 'var(--success)',
                          }}>
                            <CheckCircle size={12} />
                            Restauré
                          </span>
                        ) : (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '4px 10px',
                            borderRadius: '999px',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            background: 'var(--surface)',
                            color: 'var(--muted)',
                          }}>
                            Archivé
                          </span>
                        )}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                          {!archive.restored && (
                            <button
                              onClick={() => handleRestore(archive.id)}
                              disabled={restoringId === archive.id}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '8px 12px',
                                background: 'rgba(34, 197, 94, 0.1)',
                                color: 'var(--success)',
                                border: '1px solid rgba(34, 197, 94, 0.25)',
                                borderRadius: '10px',
                                fontSize: '0.8rem',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'background 0.2s ease, border-color 0.2s ease',
                                opacity: restoringId === archive.id ? 0.6 : 1,
                              }}
                              onMouseOver={(e) => {
                                if (restoringId !== archive.id) {
                                  e.currentTarget.style.background = 'rgba(34, 197, 94, 0.15)'
                                }
                              }}
                              onMouseOut={(e) => {
                                e.currentTarget.style.background = 'rgba(34, 197, 94, 0.1)'
                              }}
                            >
                              <ArrowCounterClockwise size={14} />
                              {restoringId === archive.id ? '...' : 'Restaurer'}
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(archive.id)}
                            disabled={deletingId === archive.id}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '8px 12px',
                              background: 'rgba(239, 68, 68, 0.1)',
                              color: 'var(--danger)',
                              border: '1px solid rgba(239, 68, 68, 0.25)',
                              borderRadius: '10px',
                              fontSize: '0.8rem',
                              fontWeight: '600',
                              cursor: 'pointer',
                              transition: 'background 0.2s ease, border-color 0.2s ease',
                              opacity: deletingId === archive.id ? 0.6 : 1,
                            }}
                            onMouseOver={(e) => {
                              if (deletingId !== archive.id) {
                                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)'
                              }
                            }}
                            onMouseOut={(e) => {
                              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'
                            }}
                          >
                            <Trash size={14} />
                            {deletingId === archive.id ? '...' : 'Supprimer'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalCount > 20 && archives && (
          <div style={{
            padding: '16px 18px',
            borderTop: '1px solid var(--border)',
            background: 'var(--surface)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
              Total : <strong style={{ color: 'var(--text)' }}>{totalCount}</strong> archive{totalCount > 1 ? 's' : ''}
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                style={{
                  padding: '8px 14px',
                  background: 'var(--panel)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  color: 'var(--text)',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: page === 1 ? 'not-allowed' : 'pointer',
                  opacity: page === 1 ? 0.5 : 1,
                  transition: 'background 0.2s ease, border-color 0.2s ease',
                }}
                onMouseOver={(e) => {
                  if (page !== 1) {
                    e.currentTarget.style.background = 'var(--hover)'
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'var(--panel)'
                }}
              >
                Précédent
              </button>
              <span style={{
                padding: '8px 12px',
                background: 'var(--inverse-bg)',
                color: 'var(--on-primary)',
                borderRadius: '10px',
                fontSize: '0.85rem',
                fontWeight: '600',
              }}>
                {page}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!archives || archives.length < 20}
                style={{
                  padding: '8px 14px',
                  background: 'var(--panel)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  color: 'var(--text)',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: (!archives || archives.length < 20) ? 'not-allowed' : 'pointer',
                  opacity: (!archives || archives.length < 20) ? 0.5 : 1,
                  transition: 'background 0.2s ease, border-color 0.2s ease',
                }}
                onMouseOver={(e) => {
                  if (archives && archives.length >= 20) {
                    e.currentTarget.style.background = 'var(--hover)'
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'var(--panel)'
                }}
              >
                Suivant
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
