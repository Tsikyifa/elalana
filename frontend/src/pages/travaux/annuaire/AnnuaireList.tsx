import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Plus, DotsThreeVertical, PencilSimple, Trash } from '@phosphor-icons/react'
import { fetchAnnuaire, deleteAnnuaireContact } from '../../../api/travaux.api'
import type { AnnuaireContact } from '../../../types/travaux'
import AnnuaireForm from './AnnuaireForm'

const ROW_ACTION_MENU_WIDTH = 180

function AnnuaireRowActions({
  contact,
  onEdit,
  onDelete,
}: {
  contact: AnnuaireContact
  onEdit: (contact: AnnuaireContact) => void
  onDelete: (id: string) => void
}) {
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const close = () => setPosition(null)

  const open = () => {
    const rect = triggerRef.current?.getBoundingClientRect()
    if (!rect) return

    const menuHeight = 100
    const below = rect.bottom + 8
    const top = below + menuHeight > window.innerHeight - 16
      ? Math.max(16, rect.top - menuHeight - 8)
      : below
    const left = Math.min(Math.max(16, rect.right - ROW_ACTION_MENU_WIDTH), window.innerWidth - ROW_ACTION_MENU_WIDTH - 16)

    setPosition({ top, left })
  }

  useEffect(() => {
    if (!position) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const handleViewportChange = () => close()

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('scroll', handleViewportChange, true)
    window.addEventListener('resize', handleViewportChange)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('scroll', handleViewportChange, true)
      window.removeEventListener('resize', handleViewportChange)
    }
  }, [position])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`icon-button${position ? ' is-open' : ''}`}
        aria-haspopup="menu"
        aria-expanded={Boolean(position)}
        aria-label={`Actions — ${contact.nom}`}
        title="Actions"
        onClick={(event) => {
          event.stopPropagation()
          position ? close() : open()
        }}
        onMouseDown={(event) => event.stopPropagation()}
        onPointerDown={(event) => event.stopPropagation()}
      >
        <DotsThreeVertical size={16} weight="bold" aria-hidden="true" />
      </button>

      {position && createPortal(
        <>
          <div
            className="row-actions__scrim"
            onClick={(event) => {
              event.stopPropagation()
              close()
            }}
            onMouseDown={(event) => event.stopPropagation()}
          />
          <div
            className="row-actions__menu"
            role="menu"
            style={{ top: position.top, left: position.left, width: ROW_ACTION_MENU_WIDTH }}
          >
            <button
              type="button"
              role="menuitem"
              className="row-actions__item"
              onMouseDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation()
                event.preventDefault()
                close()
                onEdit(contact)
              }}
            >
              <PencilSimple size={15} weight="bold" aria-hidden="true" />
              Modifier
            </button>
            <div className="row-actions__sep" role="separator" />
            <button
              type="button"
              role="menuitem"
              className="row-actions__item row-actions__item--danger"
              onMouseDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation()
                event.preventDefault()
                close()
                onDelete(contact.id)
              }}
            >
              <Trash size={15} weight="bold" aria-hidden="true" />
              Supprimer
            </button>
          </div>
        </>,
        document.body
      )}
    </>
  )
}

export function AnnuaireList() {
  const [contacts, setContacts] = useState<AnnuaireContact[]>([])
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('')
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState<AnnuaireContact | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchAnnuaire()
        setContacts(response ?? [])
      } catch {
        setContacts([])
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const visibleContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesSearch = `${contact.nom ?? ''} ${contact.fonction ?? ''} ${contact.telephone ?? ''}`
        .toLowerCase()
        .includes(search.toLowerCase())
      const matchesRegion = !region || contact.region === region
      return matchesSearch && matchesRegion
    })
  }, [contacts, region, search])

  const handleDelete = async (id: string) => {
    if (!window.confirm('Supprimer ce contact ?')) return
    try {
      await deleteAnnuaireContact(id)
      setContacts((current) => current.filter((it) => it.id !== id))
    } catch {
      alert('Erreur lors de la suppression')
    }
  }

  return (
    <section className="travaux-page">
      <div className="page-header">
        <div>
          <p className="section-kicker">Travaux</p>
          <h1>Annuaire téléphonique</h1>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div className="panel-header__title">
            <h2>Recherche et filtres</h2>
          </div>
          <button
            type="button"
            className="btn btn-primary d-inline-flex align-items-center gap-2"
            onClick={() => { setEditingItem(null); setShowForm(true) }}
          >
            <Plus size={16} weight="bold" aria-hidden="true" />
            Nouveau contact
          </button>
        </div>

        <div className="toolbar">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Nom, fonction ou numéro..."
            className="filter-select"
            style={{ minWidth: 260 }}
          />
          <select value={region} onChange={(event) => setRegion(event.target.value)} className="filter-select">
            <option value="">Toutes les régions</option>
            <option value="ANALAMANGA">Analamanga</option>
            <option value="DIANA">Diana</option>
            <option value="SOFIA">Sofia</option>
            <option value="ATSIMO">Atsimo</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-box">Chargement de l'annuaire...</div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Région</th>
                <th>Nom & fonction</th>
                <th>Téléphone</th>
                <th>WhatsApp / Email</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {visibleContacts.map((contact, index) => (
                <tr key={contact.id}>
                  <td>{index + 1}</td>
                  <td>
                    <span className="badge badge-primary">{contact.region ?? '—'}</span>
                  </td>
                  <td>
                    <strong>{contact.nom ?? '—'}</strong>
                    <small>{contact.fonction ?? '—'}</small>
                  </td>
                  <td>
                    <div>{contact.telephone ?? '—'}</div>
                    {contact.telephone1 && <small>{contact.telephone1}</small>}
                  </td>
                  <td>
                    {contact.whatsapp && <div>WhatsApp: {contact.whatsapp}</div>}
                    {contact.whatsapp1 && <small>WhatsApp 2: {contact.whatsapp1}</small>}
                    {contact.email && <small>Email: {contact.email}</small>}
                  </td>
                  <td>
                    <AnnuaireRowActions
                      contact={contact}
                      onEdit={(contact) => {
                        setEditingItem(contact)
                        setShowForm(true)
                      }}
                      onDelete={handleDelete}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <AnnuaireForm
          onClose={() => { setShowForm(false); setEditingItem(null) }}
          initialData={editingItem}
          onCreated={(created) => {
            setContacts((current) => [created, ...current])
            setShowForm(false)
          }}
          onUpdated={(updated) => {
            setContacts((current) => current.map((it) => (it.id === updated.id ? updated : it)))
            setShowForm(false)
            setEditingItem(null)
          }}
        />
      )}
    </section>
  )
}
