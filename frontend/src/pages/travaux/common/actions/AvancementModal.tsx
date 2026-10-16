import { useRef, useState } from 'react'
import { CloudArrowUp, Gauge, Paperclip, X } from '@phosphor-icons/react'
import type { PpmRow } from '../../ppm/types'
import { createAvancement, updateAvancement } from '../../../../api/travaux.api'
import type { AvancementItem } from '../../../../types/travaux'

type AvancementModalProps = {
  market: PpmRow
  onClose: (refresh?: boolean) => void
  avancement?: AvancementItem | null
  compact?: boolean
}

// ─── Parseur CSV/XLSX côté client ────────────────────────────────────────────

type ParsedRow = {
  date_avancement?: string
  avancement_physique?: string
  avancement_financier?: string
  situation_w?: string
  detail_situation?: string
  observation?: string
}

async function parseFileRow(file: File): Promise<ParsedRow | null> {
  const name = file.name.toLowerCase()

  if (name.endsWith('.csv')) {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const text = e.target?.result as string
        const lines = text.split(/\r?\n/).filter(Boolean)
        if (lines.length < 2) { resolve(null); return }
        const headers = lines[0].split(/[,;]/).map((h) => h.trim().replace(/^"|"$/g, ''))
        const values = lines[1].split(/[,;]/).map((v) => v.trim().replace(/^"|"$/g, ''))
        const row: ParsedRow = {}
        headers.forEach((h, i) => { (row as Record<string, string>)[h] = values[i] ?? '' })
        resolve(row)
      }
      reader.readAsText(file, 'utf-8')
    })
  }

  if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
    // Lecture XLSX via SheetJS si disponible, sinon message d'erreur
    try {
      // @ts-ignore – SheetJS CDN optionnel
      const XLSX = (window as any).XLSX
      if (!XLSX) {
        alert('Pour importer un fichier .xlsx, veuillez utiliser le format .csv.')
        return null
      }
      return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = (e) => {
          const data = new Uint8Array(e.target?.result as ArrayBuffer)
          const wb = XLSX.read(data, { type: 'array' })
          const ws = wb.Sheets[wb.SheetNames[0]]
          const json: Record<string, string>[] = XLSX.utils.sheet_to_json(ws, { defval: '' })
          resolve(json[0] as ParsedRow ?? null)
        }
        reader.readAsArrayBuffer(file)
      })
    } catch {
      return null
    }
  }

  return null
}

// Normalise une date peu importe son format vers YYYY-MM-DD
function normalizeDate(raw: string): string {
  if (!raw) return new Date().toISOString().slice(0, 10)
  // Déjà ISO
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw
  // DD/MM/YYYY ou DD-MM-YYYY
  const m = raw.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/)
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`
  return new Date().toISOString().slice(0, 10)
}

// Mappe les valeurs situation acceptées
function normalizeSituation(raw: string): 'En_cours' | 'Arrete' | 'Acheve' | 'Résilié' {
  const map: Record<string, 'En_cours' | 'Arrete' | 'Acheve' | 'Résilié'> = {
    en_cours: 'En_cours', encours: 'En_cours',
    arrete: 'Arrete', arrêté: 'Arrete', arret: 'Arrete',
    acheve: 'Acheve', achevé: 'Acheve',
    résilié: 'Résilié', resilie: 'Résilié',
  }
  return map[raw.toLowerCase().replace(/\s/g, '_')] ?? 'En_cours'
}

// ─── Composant ────────────────────────────────────────────────────────────────

export default function AvancementModal({ market, onClose, avancement = null, compact = false }: AvancementModalProps) {
  const [saving, setSaving] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const legendeRef = useRef<HTMLInputElement>(null)
  const importInputRef = useRef<HTMLInputElement>(null)

  // ── État contrôlé pour permettre le pré-remplissage via fichier ──
  const [date, setDate] = useState(avancement?.date_avancement ?? new Date().toISOString().slice(0, 10))
  const [situation, setSituation] = useState<'En_cours' | 'Arrete' | 'Acheve' | 'Résilié'>(
    (avancement?.situation_w as 'En_cours' | 'Arrete' | 'Acheve' | 'Résilié') ?? 'En_cours',
  )
  const [physique, setPhysique] = useState(
    String((avancement?.avancement_physique ?? Number.parseFloat(market.physique.replace('%', ''))) || 0),
  )
  const [financier, setFinancier] = useState(
    String((avancement?.avancement_financier ?? Number.parseFloat(market.financier.replace('%', ''))) || 0),
  )
  const [detailSituation, setDetailSituation] = useState(avancement?.detail_situation ?? '')
  const [observation, setObservation] = useState(avancement?.observation ?? '')
  const [importStatus, setImportStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')
  const [importMessage, setImportMessage] = useState('')

  // ── Import fichier → pré-remplissage ──
  const handleImportFile = async (file: File) => {
    setImportStatus('loading')
    setImportMessage('')
    try {
      const row = await parseFileRow(file)
      if (!row) {
        setImportStatus('error')
        setImportMessage('Impossible de lire le fichier. Vérifiez le format.')
        return
      }

      let filled = 0

      if (row.date_avancement) {
        setDate(normalizeDate(String(row.date_avancement)))
        filled++
      }
      if (row.avancement_physique !== undefined && row.avancement_physique !== '') {
        setPhysique(String(parseFloat(String(row.avancement_physique).replace(',', '.')) || 0))
        filled++
      }
      if (row.avancement_financier !== undefined && row.avancement_financier !== '') {
        setFinancier(String(parseFloat(String(row.avancement_financier).replace(',', '.')) || 0))
        filled++
      }
      if (row.situation_w) {
        setSituation(normalizeSituation(String(row.situation_w)))
        filled++
      }
      if (row.detail_situation) {
        setDetailSituation(String(row.detail_situation))
        filled++
      }
      if (row.observation) {
        setObservation(String(row.observation))
        filled++
      }

      setImportStatus('ok')
      setImportMessage(`${filled} champ(s) pré-rempli(s) depuis le fichier.`)
    } catch {
      setImportStatus('error')
      setImportMessage('Erreur lors de la lecture du fichier.')
    }
  }

  // ── Bouton d'import compact ──
  const ImportButton = () => (
    <div style={{ marginBottom: 14 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
          padding: '10px 14px',
          background: importStatus === 'ok'
            ? 'rgba(16, 185, 129, 0.08)'
            : importStatus === 'error'
            ? 'rgba(239, 68, 68, 0.08)'
            : 'rgba(59, 130, 246, 0.07)',
          border: `1px solid ${importStatus === 'ok' ? 'rgba(16, 185, 129, 0.25)' : importStatus === 'error' ? 'rgba(239, 68, 68, 0.25)' : 'rgba(59, 130, 246, 0.22)'}`,
          borderRadius: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CloudArrowUp
            size={17}
            weight="bold"
            color={importStatus === 'ok' ? '#10b981' : importStatus === 'error' ? '#f87171' : '#60a5fa'}
          />
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            Pré-remplir depuis un fichier
          </span>
          {importMessage && (
            <span style={{
              fontSize: '0.75rem',
              color: importStatus === 'ok' ? '#10b981' : '#f87171',
              fontWeight: 500,
            }}>
              — {importMessage}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            disabled={importStatus === 'loading'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '5px 12px',
              background: 'rgba(59, 130, 246, 0.12)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              borderRadius: 8,
              color: '#60a5fa',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {importStatus === 'loading' ? 'Lecture…' : 'Choisir un fichier (.csv / .xlsx)'}
          </button>
          {importStatus !== 'idle' && (
            <button
              type="button"
              title="Réinitialiser"
              onClick={() => { setImportStatus('idle'); setImportMessage('') }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-2)', display: 'flex' }}
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Input caché */}
      <input
        ref={importInputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) void handleImportFile(f)
          e.target.value = ''
        }}
      />

      {/* Légende des colonnes attendues */}
      {importStatus === 'idle' && (
        <p style={{ margin: '6px 0 0 2px', fontSize: '0.72rem', color: 'var(--text-2)' }}>
          Colonnes attendues :&nbsp;
          {['date_avancement', 'avancement_physique', 'avancement_financier', 'situation_w', 'detail_situation', 'observation'].map((c, i, arr) => (
            <span key={c}>
              <code style={{ fontSize: '0.7rem' }}>{c}</code>{i < arr.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
      )}
    </div>
  )

  // ── Champs communs aux deux layouts ──
  const fields = (
    <>
      <ImportButton />

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <label className="form-label fw-bold small" htmlFor="ppm-av-date">Date du relevé</label>
          <input
            id="ppm-av-date"
            type="date"
            className="filter-select"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-bold small" htmlFor="ppm-av-etat">État d'avancement</label>
          <select
            id="ppm-av-etat"
            className="filter-select"
            value={situation}
            onChange={(e) => setSituation(e.target.value as 'En_cours' | 'Arrete' | 'Acheve' | 'Résilié')}
          >
            <option value="En_cours">En cours</option>
            <option value="Arrete">En retard / Arrêté</option>
            <option value="Acheve">Achevé</option>
            <option value="Résilié">Résilié</option>
          </select>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <div className="marche-alert-box">
            <label className="form-label fw-bold small" htmlFor="ppm-av-physique">% Physique</label>
            <input
              id="ppm-av-physique"
              className="filter-select"
              type="number"
              inputMode="decimal"
              value={physique}
              onChange={(e) => setPhysique(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="marche-alert-box">
            <label className="form-label fw-bold small" htmlFor="ppm-av-financier">% Financier</label>
            <input
              id="ppm-av-financier"
              className="filter-select"
              type="number"
              inputMode="decimal"
              value={financier}
              onChange={(e) => setFinancier(e.target.value)}
            />
          </div>
        </div>
      </div>
    </>
  )

  const handleSave = async () => {
    setSaving(true)
    try {
      const files = Array.from(fileRef.current?.files ?? [])
      const legend = legendeRef.current?.value ?? ''

      const payload = {
        marche: market.id,
        date_avancement: date,
        avancement_physique: Number(physique) || 0,
        avancement_financier: Number(financier) || 0,
        situation_w: situation,
        detail_situation: detailSituation,
        observation,
      }

      if (avancement && avancement.id) {
        await updateAvancement(avancement.id, payload)
        window.dispatchEvent(new CustomEvent('avancement:updated'))
      } else {
        await createAvancement(payload, files.length > 0 ? files[0] : null, legend, files)
        window.dispatchEvent(new CustomEvent('avancement:created'))
      }
      onClose(true)
    } catch {
      alert("Erreur lors de l'enregistrement du relevé.")
      setSaving(false)
      onClose(false)
    }
  }

  return (
    <div className="panel-body marche-form">
      <div className="p-4">
        {!compact && (
          <div className="row g-3 mb-4 p-3 bg-white rounded shadow-sm mx-0">
            <div className="col-12 d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom pb-2 mb-3">
              <h6 className="fw-bold mb-0">MARCHÉ CONCERNÉ</h6>
              <span className="badge" style={{ background: 'var(--border)', color: 'var(--text)', padding: '0.4rem 0.7rem', borderRadius: 999 }}>
                {market.axe}
              </span>
            </div>
            <div className="col-md-7">
              <label className="form-label fw-bold small" htmlFor="ppm-av-objet">Objet</label>
              <input id="ppm-av-objet" className="filter-select" defaultValue={market.objet} readOnly style={{ background: 'var(--panel-soft)' }} />
            </div>
            <div className="col-md-5">
              <label className="form-label fw-bold small" htmlFor="ppm-av-titulaire">Entreprise</label>
              <input id="ppm-av-titulaire" className="filter-select" defaultValue={market.titulaire} readOnly style={{ background: 'var(--panel-soft)' }} />
            </div>
          </div>
        )}

        {!compact ? (
          <div className="row g-3">
            <div className="col-lg-7">
              <div className="d-flex flex-column gap-3 h-100">
                <div className="card shadow-sm border-0">
                  <div className="card-header fw-bold py-3" style={{ background: 'var(--panel-soft)', color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                    <span className="marche-section__title">
                      <Gauge size={18} weight="bold" aria-hidden="true" />
                      Indicateurs de performance
                    </span>
                  </div>
                  <div className="card-body p-4">
                    {fields}
                  </div>
                </div>

                <div className="card shadow-sm border-0 flex-grow-1">
                  <div className="card-header fw-bold py-3" style={{ background: 'var(--panel-soft)', color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                    Détails et observations
                  </div>
                  <div className="card-body p-4">
                    <div className="mb-3">
                      <label className="form-label fw-bold small" htmlFor="ppm-av-situation">Situation détaillée</label>
                      <textarea
                        id="ppm-av-situation"
                        className="form-control marche-textarea"
                        rows={4}
                        value={detailSituation}
                        onChange={(e) => setDetailSituation(e.target.value)}
                        placeholder="Décrivez la situation détaillée..."
                      />
                    </div>
                    <div>
                      <label className="form-label fw-bold small" htmlFor="ppm-av-observations">Observations particulières</label>
                      <textarea
                        id="ppm-av-observations"
                        className="form-control marche-textarea"
                        rows={4}
                        value={observation}
                        onChange={(e) => setObservation(e.target.value)}
                        placeholder="Observations particulières..."
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card shadow-sm border-0 h-100 d-flex flex-column">
                <div className="card-header fw-bold py-3" style={{ background: 'var(--panel-soft)', color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                  <span className="marche-section__title">
                    <Paperclip size={18} weight="bold" aria-hidden="true" />
                    Pièces jointes
                  </span>
                </div>
                <div className="card-body d-flex flex-column flex-grow-1" style={{ background: 'var(--surface)' }}>
                  <div className="p-3 border rounded mb-3 bg-white shadow-sm">
                    <label className="form-label fw-bold small" htmlFor="ppm-av-fichier">Fichier(s)</label>
                    <input ref={fileRef} id="ppm-av-fichier" type="file" className="filter-select" multiple accept="image/jpeg,image/png,image/gif,image/webp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.rar" />
                  </div>
                  <div className="p-3 border rounded bg-white shadow-sm">
                    <label className="form-label fw-bold small" htmlFor="ppm-av-legende">Légende / Description</label>
                    <input ref={legendeRef} id="ppm-av-legende" className="filter-select" defaultValue="Photo du site" />
                  </div>
                  <p className="small text-muted fst-italic mt-auto pt-3 mb-0 border-top">
                    Max 5Mo par fichier. Accepte JPG, PNG, PDF, Office, ZIP, etc.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4">
            <div className="card shadow-sm border-0">
              <div className="card-header fw-bold py-3" style={{ background: 'var(--panel-soft)', color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                <span className="marche-section__title">
                  <Gauge size={18} weight="bold" aria-hidden="true" />
                  Indicateurs de performance
                </span>
              </div>
              <div className="card-body p-4">
                {fields}

                <div className="mt-4">
                  <div className="card shadow-sm border-0 mt-3">
                    <div className="card-header fw-bold py-3" style={{ background: 'var(--panel-soft)', color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                      Détails et observations
                    </div>
                    <div className="card-body p-4">
                      <div className="mb-3">
                        <label className="form-label fw-bold small" htmlFor="ppm-av-situation">Situation détaillée</label>
                        <textarea
                          id="ppm-av-situation"
                          className="form-control marche-textarea"
                          rows={4}
                          value={detailSituation}
                          onChange={(e) => setDetailSituation(e.target.value)}
                          placeholder="Décrivez la situation détaillée..."
                        />
                      </div>
                      <div>
                        <label className="form-label fw-bold small" htmlFor="ppm-av-observations">Observations particulières</label>
                        <textarea
                          id="ppm-av-observations"
                          className="form-control marche-textarea"
                          rows={4}
                          value={observation}
                          onChange={(e) => setObservation(e.target.value)}
                          placeholder="Observations particulières..."
                        />
                      </div>
                    </div>
                  </div>

                  <div className="card shadow-sm border-0 mt-3">
                    <div className="card-header fw-bold py-3" style={{ background: 'var(--panel-soft)', color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                      <span className="marche-section__title">
                        <Paperclip size={18} weight="bold" aria-hidden="true" />
                        Pièces jointes
                      </span>
                    </div>
                    <div className="card-body d-flex flex-column" style={{ background: 'var(--surface)' }}>
                      <div className="p-3 border rounded mb-3 bg-white shadow-sm">
                        <label className="form-label fw-bold small" htmlFor="ppm-av-fichier">Fichier(s)</label>
                        <input ref={fileRef} id="ppm-av-fichier" type="file" className="filter-select" multiple accept="image/jpeg,image/png,image/gif,image/webp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.rar" />
                      </div>
                      <div className="p-3 border rounded bg-white shadow-sm">
                        <label className="form-label fw-bold small" htmlFor="ppm-av-legende">Légende / Description</label>
                        <input ref={legendeRef} id="ppm-av-legende" className="filter-select" defaultValue="Photo du site" />
                      </div>
                      <p className="small text-muted fst-italic mt-3 pt-3 mb-0 border-top">
                        Max 5Mo par fichier. JPG, PNG ou PDF.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 pb-4 d-flex justify-content-between align-items-center border-top pt-4">
        <button type="button" className="btn btn-ghost" onClick={() => onClose(false)}>Retour au marché</button>
        <button
          type="button"
          className="btn btn-success"
          disabled={saving}
          onClick={() => void handleSave()}
        >
          {saving ? 'Enregistrement…' : avancement && avancement.id ? 'Mettre à jour' : 'Enregistrer le relevé'}
        </button>
      </div>
    </div>
  )
}
