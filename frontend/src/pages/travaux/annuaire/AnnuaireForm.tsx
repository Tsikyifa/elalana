import { useEffect, useState } from 'react'
import { X } from '@phosphor-icons/react'
import type { AnnuaireContact } from '../../../types/travaux'
import { createAnnuaireContact, updateAnnuaireContact } from '../../../api/travaux.api'

type AnnuaireFormProps = {
  onClose: () => void
  initialData?: AnnuaireContact | null
  onCreated?: (contact: AnnuaireContact) => void
  onUpdated?: (contact: AnnuaireContact) => void
}

const REGION_CHOICES = [
  { value: 'ANALAMANGA', label: 'Analamanga' },
  { value: 'DIANA', label: 'Diana' },
  { value: 'SOFIA', label: 'Sofia' },
  { value: 'ATSIMO', label: 'Atsimo' },
  { value: 'ATsinanana', label: 'Atsinanana' },
  { value: 'Alaotra', label: 'Alaotra' },
  { value: 'MATSINATRA', label: 'Matsinatra' },
  { value: 'Vakinankaratra', label: 'Vakinankaratra' },
  { value: 'IHOROMBE', label: 'Ihorombe' },
  { value: 'Menabe', label: 'Menabe' },
  { value: 'Melaky', label: 'Melaky' },
  { value: 'Bongolava', label: 'Bongolava' },
  { value: 'Itasy', label: 'Itasy' },
  { value: 'Vatovavy', label: 'Vatovavy' },
  { value: 'Fitovinany', label: 'Fitovinany' },
  { value: 'Haute Matsiatra', label: 'Haute Matsiatra' },
  { value: 'Amoron i Mania', label: 'Amoron i Mania' },
  { value: 'Atsinanana', label: 'Atsinanana' },
  { value: 'Anosy', label: 'Anosy' },
  { value: 'Androy', label: 'Androy' },
]

export default function AnnuaireForm({ onClose, initialData, onCreated, onUpdated }: AnnuaireFormProps) {
  const [formData, setFormData] = useState({
    nom: initialData?.nom ?? '',
    fonction: initialData?.fonction ?? '',
    region: initialData?.region ?? '',
    telephone: initialData?.telephone ?? '',
    telephone1: initialData?.telephone1 ?? '',
    whatsapp: initialData?.whatsapp ?? '',
    whatsapp1: initialData?.whatsapp1 ?? '',
    email: initialData?.email ?? '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isEdit = Boolean(initialData?.id)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (isEdit && initialData?.id) {
        const updated = await updateAnnuaireContact(initialData.id, formData)
        onUpdated?.(updated)
      } else {
        const created = await createAnnuaireContact(formData)
        onCreated?.(created)
      }
    } catch (err: any) {
      setError(err.message || 'Erreur lors de l\'enregistrement')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="marche-modal-overlay"
      style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 40 }}
    >
      <div className="marche-modal-backdrop" onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'var(--scrim)' }} />
      <div className="marche-modal" style={{ position: 'relative', width: 'min(650px,96%)', maxHeight: '90vh', overflow: 'auto', zIndex: 61 }}>
        <div className="panel">
          <div className="panel-header">
            <div className="panel-header__title">
              <h5>{isEdit ? 'Modifier le contact' : 'Nouveau contact'}</h5>
            </div>
            <div>
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Annuler
              </button>
            </div>
          </div>

          <form className="panel-body marche-form" onSubmit={handleSubmit}>
            {error && (
              <div className="alert alert-danger py-2 px-3 small" role="alert">
                {error}
              </div>
            )}

            <div className="row g-3 mb-4 p-3 bg-white rounded shadow-sm mx-0">
              <div className="col-12 border-bottom pb-2 mb-3">
                <h6 className="fw-bold mb-0">INFORMATIONS DU CONTACT</h6>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold small">Nom *</label>
                <input
                  id="nom"
                  type="text"
                  className="filter-select"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold small">Fonction</label>
                <input
                  id="fonction"
                  type="text"
                  className="filter-select"
                  value={formData.fonction}
                  onChange={(e) => setFormData({ ...formData, fonction: e.target.value })}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold small">Région *</label>
                <select
                  id="region"
                  className="filter-select"
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  required
                >
                  <option value="">Sélectionner une région</option>
                  {REGION_CHOICES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold small">Téléphone principal *</label>
                <input
                  id="telephone"
                  type="tel"
                  className="filter-select"
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold small">Téléphone secondaire</label>
                <input
                  id="telephone1"
                  type="tel"
                  className="filter-select"
                  value={formData.telephone1}
                  onChange={(e) => setFormData({ ...formData, telephone1: e.target.value })}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold small">WhatsApp principal</label>
                <input
                  id="whatsapp"
                  type="tel"
                  className="filter-select"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold small">WhatsApp secondaire</label>
                <input
                  id="whatsapp1"
                  type="tel"
                  className="filter-select"
                  value={formData.whatsapp1}
                  onChange={(e) => setFormData({ ...formData, whatsapp1: e.target.value })}
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-bold small">Email</label>
                <input
                  id="email"
                  type="email"
                  className="filter-select"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="panel-footer d-flex justify-content-end gap-2">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Enregistrement...' : isEdit ? 'Modifier' : 'Créer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
