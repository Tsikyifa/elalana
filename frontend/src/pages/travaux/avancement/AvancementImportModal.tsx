import { useRef, useState } from 'react'
import {
  ArrowSquareOut,
  CheckCircle,
  CloudArrowUp,
  DownloadSimple,
  FileXls,
  SpinnerGap,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import { API_BASE_URL } from '../../../api/client'

type ImportResult = {
  success: boolean
  created_count: number
  error_count: number
  created: { ligne: number; marche: string; date: string; id: string }[]
  errors: { ligne: number; erreurs: string[] }[]
}

type Props = {
  onClose: () => void
  onImported?: () => void
}

export default function AvancementImportModal({ onClose, onImported }: Props) {
  const [dragOver, setDragOver] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [result, setResult] = useState<ImportResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = (f: File) => {
    const name = f.name.toLowerCase()
    if (!name.endsWith('.xlsx') && !name.endsWith('.xls') && !name.endsWith('.csv')) {
      setError('Format non supporté. Veuillez utiliser un fichier .xlsx, .xls ou .csv.')
      return
    }
    setFile(f)
    setResult(null)
    setError(null)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) handleFile(dropped)
  }

  const handleUpload = async () => {
    if (!file) return
    setIsUploading(true)
    setError(null)
    setResult(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch(`${API_BASE_URL}/travaux/avancements/import/`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      })

      const json = await res.json() as ImportResult | { detail: string }

      if (!res.ok) {
        const errMsg = (json as { detail: string }).detail || `Erreur ${res.status}`
        setError(errMsg)
        return
      }

      const importResult = json as ImportResult
      setResult(importResult)

      if (importResult.created_count > 0) {
        onImported?.()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de l\'import.')
    } finally {
      setIsUploading(false)
    }
  }

  const downloadTemplate = () => {
    window.open(`${API_BASE_URL}/travaux/avancements/template/`, '_blank')
  }

  const reset = () => {
    setFile(null)
    setResult(null)
    setError(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.55)',
        backdropFilter: 'blur(3px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        style={{
          background: 'var(--panel, #1a2235)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          width: '100%',
          maxWidth: 580,
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 24px 16px',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: 'rgba(59, 130, 246, 0.15)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CloudArrowUp size={20} weight="bold" color="#60a5fa" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: 'var(--text)' }}>
                Importer des avancements
              </h2>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-2)' }}>
                Depuis un fichier Excel (.xlsx) ou CSV
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-2)',
              padding: 4,
              borderRadius: 8,
              display: 'flex',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '20px 24px 24px', display: 'grid', gap: 16 }}>
          {/* Étape 1 — Télécharger le modèle */}
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.06)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: 12,
              padding: '14px 16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <p style={{ margin: '0 0 2px', fontSize: '0.88rem', fontWeight: 700, color: 'var(--text)' }}>
                  Étape 1 — Télécharger le modèle
                </p>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-2)', lineHeight: 1.45 }}>
                  Remplissez le fichier Excel modèle, puis réimportez-le.
                  Une feuille «&nbsp;Aide&nbsp;» explique chaque colonne.
                </p>
              </div>
              <button
                type="button"
                onClick={downloadTemplate}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 14px',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  borderRadius: 10,
                  color: '#10b981',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <DownloadSimple size={16} weight="bold" />
                Télécharger le modèle (.xlsx)
                <ArrowSquareOut size={13} />
              </button>
            </div>

            {/* Colonnes du template */}
            <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {[
                { label: 'num_marche', required: true },
                { label: 'date_avancement', required: true },
                { label: 'avancement_physique', required: false },
                { label: 'avancement_financier', required: false },
                { label: 'situation_w', required: true },
                { label: 'detail_situation', required: false },
                { label: 'observation', required: false },
              ].map(({ label, required }) => (
                <span
                  key={label}
                  style={{
                    padding: '3px 9px',
                    borderRadius: 6,
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    fontFamily: 'monospace',
                    background: required ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                    border: `1px solid ${required ? 'rgba(239, 68, 68, 0.25)' : 'rgba(59, 130, 246, 0.2)'}`,
                    color: required ? '#f87171' : '#60a5fa',
                  }}
                >
                  {label}{required ? ' *' : ''}
                </span>
              ))}
              <span style={{ fontSize: '0.68rem', color: 'var(--text-2)', alignSelf: 'center', marginLeft: 2 }}>
                * obligatoire
              </span>
            </div>
          </div>

          {/* Étape 2 — Déposer le fichier */}
          <div>
            <p style={{ margin: '0 0 8px', fontSize: '0.88rem', fontWeight: 700, color: 'var(--text)' }}>
              Étape 2 — Sélectionner votre fichier
            </p>

            {!result ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                style={{
                  border: `2px dashed ${dragOver ? '#3b82f6' : file ? '#10b981' : 'var(--border)'}`,
                  borderRadius: 14,
                  padding: '28px 20px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: dragOver
                    ? 'rgba(59, 130, 246, 0.06)'
                    : file
                    ? 'rgba(16, 185, 129, 0.05)'
                    : 'var(--panel-soft, rgba(255,255,255,0.03))',
                  transition: 'all 0.2s ease',
                }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  style={{ display: 'none' }}
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
                />
                {file ? (
                  <>
                    <FileXls size={32} weight="fill" color="#10b981" style={{ marginBottom: 8 }} />
                    <p style={{ margin: '0 0 4px', fontWeight: 700, color: '#10b981', fontSize: '0.92rem' }}>
                      {file.name}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-2)' }}>
                      {(file.size / 1024).toFixed(1)} Ko — Cliquez pour changer
                    </p>
                  </>
                ) : (
                  <>
                    <CloudArrowUp size={32} weight="duotone" color="#60a5fa" style={{ marginBottom: 8 }} />
                    <p style={{ margin: '0 0 4px', fontWeight: 600, color: 'var(--text)', fontSize: '0.9rem' }}>
                      Glissez-déposez ou cliquez pour sélectionner
                    </p>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-2)' }}>
                      Formats acceptés : .xlsx, .xls, .csv
                    </p>
                  </>
                )}
              </div>
            ) : null}

            {error && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  padding: '10px 14px',
                  background: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  borderRadius: 10,
                  marginTop: 10,
                }}
              >
                <WarningCircle size={17} color="#f87171" style={{ flexShrink: 0, marginTop: 1 }} />
                <span style={{ fontSize: '0.84rem', color: '#f87171' }}>{error}</span>
              </div>
            )}
          </div>

          {/* Boutons d'action */}
          {!result && (
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                onClick={handleUpload}
                disabled={!file || isUploading}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '11px 20px',
                  background: !file || isUploading ? 'var(--border)' : 'var(--primary, #3b82f6)',
                  border: 'none',
                  borderRadius: 12,
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: !file || isUploading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {isUploading ? (
                  <>
                    <SpinnerGap size={18} className="spin" />
                    Import en cours...
                  </>
                ) : (
                  <>
                    <CloudArrowUp size={18} weight="bold" />
                    Importer le fichier
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: '11px 18px',
                  background: 'none',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  color: 'var(--text-2)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                }}
              >
                Annuler
              </button>
            </div>
          )}

          {/* Résultats d'import */}
          {result && (
            <div style={{ display: 'grid', gap: 12 }}>
              {/* Bilan */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div
                  style={{
                    padding: '14px 16px',
                    background: 'rgba(16, 185, 129, 0.08)',
                    border: '1px solid rgba(16, 185, 129, 0.25)',
                    borderRadius: 12,
                    textAlign: 'center',
                  }}
                >
                  <CheckCircle size={24} weight="fill" color="#10b981" style={{ marginBottom: 4 }} />
                  <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#10b981' }}>
                    {result.created_count}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-2)' }}>
                    avancements importés
                  </p>
                </div>
                <div
                  style={{
                    padding: '14px 16px',
                    background: result.error_count > 0 ? 'rgba(239, 68, 68, 0.08)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${result.error_count > 0 ? 'rgba(239, 68, 68, 0.25)' : 'var(--border)'}`,
                    borderRadius: 12,
                    textAlign: 'center',
                  }}
                >
                  <WarningCircle
                    size={24}
                    weight="fill"
                    color={result.error_count > 0 ? '#f87171' : 'var(--text-2)'}
                    style={{ marginBottom: 4 }}
                  />
                  <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: result.error_count > 0 ? '#f87171' : 'var(--text-2)' }}>
                    {result.error_count}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-2)' }}>
                    ligne(s) en erreur
                  </p>
                </div>
              </div>

              {/* Lignes en erreur */}
              {result.errors.length > 0 && (
                <div>
                  <p style={{ margin: '0 0 8px', fontSize: '0.84rem', fontWeight: 700, color: '#f87171' }}>
                    Détail des erreurs
                  </p>
                  <div
                    style={{
                      maxHeight: 200,
                      overflowY: 'auto',
                      display: 'grid',
                      gap: 6,
                    }}
                  >
                    {result.errors.map(({ ligne, erreurs }) => (
                      <div
                        key={ligne}
                        style={{
                          padding: '8px 12px',
                          background: 'rgba(239, 68, 68, 0.06)',
                          border: '1px solid rgba(239, 68, 68, 0.2)',
                          borderRadius: 8,
                          fontSize: '0.8rem',
                        }}
                      >
                        <span style={{ fontWeight: 700, color: '#f87171' }}>Ligne {ligne} :</span>
                        <ul style={{ margin: '4px 0 0 16px', padding: 0, color: 'var(--text-2)' }}>
                          {erreurs.map((e, i) => <li key={i}>{e}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions après résultat */}
              <div style={{ display: 'flex', gap: 10 }}>
                {result.error_count > 0 && (
                  <button
                    type="button"
                    onClick={reset}
                    style={{
                      flex: 1,
                      padding: '11px 18px',
                      background: 'rgba(59, 130, 246, 0.1)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: 12,
                      color: '#60a5fa',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                    }}
                  >
                    Réessayer avec un nouveau fichier
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    flex: 1,
                    padding: '11px 18px',
                    background: 'var(--primary, #3b82f6)',
                    border: 'none',
                    borderRadius: 12,
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                >
                  {result.created_count > 0 ? 'Fermer' : 'Retour'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
