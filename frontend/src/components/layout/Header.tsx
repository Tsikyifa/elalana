import { useEffect, useRef, useState } from 'react'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { AppPage } from '../../App'
import { Bell, SignOut, List, Check, X, CheckCircle, DownloadSimple, FileXls, FilePdf, WarningCircle } from '@phosphor-icons/react'
import {
  fetchNotifications,
  fetchUnreadNotificationsCount,
  markNotificationRead,
  markNotificationsRead,
  deleteNotification,
  clearAllNotifications,
  type NotificationItem,
} from '../../api/notifications.api'
import { fetchMarches, fetchBacs, fetchConventionProgramme } from '../../api/travaux.api'
import { fetchUserManagement } from '../../api/users.api'
import { ProfileMenu } from './ProfileMenu'
import { buildHash } from '../../routes/hashRoute'
import { MOBILE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery'

const NOTIFICATION_POLL_MS = 5000

const pageTitles: Record<AppPage, string> = {
  dashboard: 'Tableau de bord',
  travaux: 'Gestion des marchés',
  cartographie: 'Cartographie du Réseau Routier & Chantiers',
  annuaire: 'Annuaire téléphonique',
  bac: 'Bacs de traversée',
  cp: 'Conventions programme',
  users: 'Gestion des utilisateurs',
  notifications: 'Notifications',
  archives: 'Archives',
  agent: 'Assistant IA ELALANA',
}

type HeaderProps = {
  activePage: AppPage
  onLogout?: () => void
  mobileSidebarOpen?: boolean
  onToggleMobileSidebar?: () => void
  isAdmin?: boolean
  isSuperuser?: boolean
}

export function Header({ activePage, onLogout, mobileSidebarOpen, onToggleMobileSidebar, isAdmin = false, isSuperuser = false }: HeaderProps) {
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [exportMenuOpen, setExportMenuOpen] = useState(false)
  const [exportFormat, setExportFormat] = useState<'excel' | 'pdf' | null>(null)
  const [selectedExports, setSelectedExports] = useState({
    marches: false,
    bacs: false,
    conventions: false,
    utilisateurs: false,
  })
  const [isExporting, setIsExporting] = useState(false)
  const [retardModal, setRetardModal] = useState<NotificationItem | null>(null)
  const [agentToast, setAgentToast] = useState<string | null>(null)
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false)

  const seenNotificationIdsRef = useRef<Set<number>>(new Set())
  const isInitialLoadRef = useRef(true)

  useEffect(() => {
    let cancelled = false

    async function loadNotifications() {
      try {
        const [items, count] = await Promise.all([
          fetchNotifications(),
          fetchUnreadNotificationsCount(),
        ])

        if (cancelled) return

        setNotifications(items.slice(0, 10))
        setUnreadCount(count)

        if (typeof window !== 'undefined') {
          for (const item of items) {
            if (!seenNotificationIdsRef.current.has(item.id)) {
              seenNotificationIdsRef.current.add(item.id)
              if (!isInitialLoadRef.current) {
                if (item.type === 'avancement_nouveau') {
                  window.dispatchEvent(new CustomEvent('avancement:created', { detail: item }))
                } else if (item.type === 'message_nouveau') {
                  window.dispatchEvent(new CustomEvent('message:created', { detail: item }))
                } else if (item.type === 'marche_en_retard') {
                  window.dispatchEvent(new CustomEvent('marche:retard', { detail: item }))
                }
              }
            }
          }
          isInitialLoadRef.current = false
        }
      } catch (error) {
        console.warn('notification load failed', error)
      }
    }

    void loadNotifications()

    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'hidden') {
        void loadNotifications()
      }
    }, NOTIFICATION_POLL_MS)

    const onVisibilityChange = () => {
      if (document.visibilityState !== 'hidden') {
        void loadNotifications()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    // Écouter les événements de retard de marché
    const handleMarcheRetard = (event: CustomEvent) => {
      const notification = event.detail as NotificationItem
      setRetardModal(notification)
    }
    window.addEventListener('marche:retard', handleMarcheRetard as EventListener)

    // Écouter les décisions IA approuvées → recharger les notifs + toast
    const handleAgentApproved = (event: CustomEvent) => {
      const { marcheTitle } = event.detail as { marcheTitle?: string }
      void loadNotifications()
      setAgentToast(
        marcheTitle
          ? `✓ Chef de projet notifié — ${marcheTitle}`
          : '✓ Chef de projet notifié avec succès.'
      )
      window.setTimeout(() => setAgentToast(null), 4500)
    }
    window.addEventListener('agent:decision_approved', handleAgentApproved as EventListener)

    // Close dropdown menus when clicking outside
    const handleClickOutside = () => {
      setExportMenuOpen(false)
      setIsOpen(false)
    }

    document.addEventListener('click', handleClickOutside)

    return () => {
      cancelled = true
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      document.removeEventListener('click', handleClickOutside)
      window.removeEventListener('marche:retard', handleMarcheRetard as EventListener)
      window.removeEventListener('agent:decision_approved', handleAgentApproved as EventListener)
    }
  }, [])

  const handleMarkAsRead = async () => {
    try {
      const response = await markNotificationsRead()
      if (response.success) {
        setNotifications((current) => current.map((item) => ({ ...item, is_read: true })))
        setUnreadCount(0)
      }
    } catch (error) {
      console.warn('mark notifications read failed', error)
    }
  }

  const handleDeleteNotification = async (notification: NotificationItem) => {
    try {
      await deleteNotification(notification.id)
      setNotifications((current) => current.filter((item) => item.id !== notification.id))
      if (!notification.is_read) {
        setUnreadCount((current) => Math.max(0, current - 1))
      }
    } catch (error) {
      console.warn('delete notification failed', error)
    }
  }

  const handleClearAll = async () => {
    if (!window.confirm('Voulez-vous vraiment effacer toutes les notifications ?')) return
    try {
      await clearAllNotifications()
      setNotifications([])
      setUnreadCount(0)
    } catch (error) {
      console.warn('clear all notifications failed', error)
    }
  }

  const handleNotificationClick = async (notification: NotificationItem) => {
    if (!notification.is_read) {
      try {
        const response = await markNotificationRead(notification.id)
        if (response.success) {
          setNotifications((current) =>
            current.map((item) =>
              item.id === notification.id ? { ...item, is_read: true, read_at: item.read_at ?? new Date().toISOString() } : item,
            ),
          )
          setUnreadCount((current) => Math.max(0, current - 1))
        }
      } catch (error) {
        console.warn('mark notification read failed', error)
      }
    }

    if (notification.related_model === 'Marche' && notification.related_id) {
      const targetTab = notification.type === 'message_nouveau' ? 'discussion' : 'detail'
      window.location.hash = buildHash({ page: 'travaux', tab: null, detailId: String(notification.related_id), detailTab: targetTab })
    }

    if (notification.type === 'nouvelle_inscription' || notification.related_model === 'User') {
      window.location.hash = buildHash({ page: 'users', tab: null })
    }

    setIsOpen(false)
  }

  const handleExport = async () => {
    if (!exportFormat) return

    const hasSelection = Object.values(selectedExports).some(Boolean)
    if (!hasSelection) {
      alert('Veuillez sélectionner au moins une donnée à exporter.')
      return
    }

    setIsExporting(true)
    try {
      const data: any = {}

      if (selectedExports.marches) {
        const marches = await fetchMarches()
        data.marches = marches.map((m: any) => {
          const delai = m.delai_nombre && m.delai_unit ? `${m.delai_nombre} ${m.delai_unit}` : ''
          const troncons = m.segments_pk && m.segments_pk.length > 0
            ? m.segments_pk.map((s: any) => `${s.pk_debut} au ${s.pk_fin}`).join(', ')
            : ''

          // Récupérer le dernier avancement depuis l'API
          const dernierAvancement = m.dernier_avancement || null

          return {
            'N° Marché': m.num_marche || '',
            'Description': m.description || m.resume || '',
            'Axe': m.axe_detail?.designation || m.axe || '',
            'Longueur': m.axe_detail?.longueur_total || m.longueur_totale || '',
            'Région': m.region || '',
            'Titulaire': m.titulaire || '',
            'Chef de projet': m.axe_detail?.attache_suivi_display || '',
            'Financement': m.financement_display || m.financement || '',
            'Tiers / Maître d\'œuvre': m.tiers || '',
            'Marché anticipé': m.est_anticipe ? 'Oui' : 'Non',
            'Étape actuelle': m.etape_actuelle_display || '',
            'Responsable': m.responsable || '',
            'Date OS': m.os_com || '',
            'Délai contractuel': delai,
            'Montant total': m.montant || '',
            'Détails financement': m.detail_financement || '',
            'Tronçons': troncons,
            'Date dernier avancement': dernierAvancement?.date_avancement ? new Date(dernierAvancement.date_avancement).toLocaleDateString('fr-FR') : '',
            'Avancement physique (%)': dernierAvancement?.avancement_physique || 0,
            'Avancement financier (%)': dernierAvancement?.avancement_financier || 0,
            'Avancement temporel (%)': dernierAvancement?.avancement_temporel || 0,
            'Situation': dernierAvancement?.situation_w_display || dernierAvancement?.situation_w || '',
            'Détail situation': dernierAvancement?.detail_situation || '',
            'Observation': dernierAvancement?.observation || '',
            'En retard': dernierAvancement?.est_en_retard ? 'Oui' : 'Non',
          }
        })
      }

      if (selectedExports.bacs) {
        const bacs = await fetchBacs()
        data.bacs = bacs.map((b: any) => ({
          'ID': b.id || '',
          'Axe': b.axe_detail?.designation || b.axe || '',
          'Région': b.region_display || b.region || '',
          'Localité': b.localite || '',
          'PK Bac': b.pk_bac || '',
          'Rivière': b.riviere || '',
          'Propulsion': b.propulsion || '',
          'Portance': b.portance || '',
          'Capacité': b.nbr_capacite || '',
          'Longueur travers': b.longueur_travers || '',
          'Constructeur': b.constructeur || '',
          'Gestionnaire': b.gestionnaire || '',
          'Chef bac': b.chef_bac || '',
          'État bac': b.etat_bac_display || b.etat_bac || '',
          'Détail état': b.detail_etat_bac || '',
          'Observation': b.observation || '',
          'Année entretien': b.annee_entretien || '',
          'Année acquisition': b.annee_acquisition || '',
          'Besoin entretien': b.besoin_entretien_bac || '',
          'État financement': b.etat_financement_display || '',
          'Année exercice': b.annee_exercice || '',
          'Projet en cours': b.projet_en_cours || '',
          'Projet en perspective': b.projet_en_perspective || '',
        }))
      }

      if (selectedExports.conventions) {
        const conventions = await fetchConventionProgramme()
        data.conventions = conventions.map((c: any) => ({
          'ID': c.id || '',
          'Axe': c.axe_detail?.designation || c.axe || '',
          'Section': c.section || '',
          'Région': c.region_display || c.region || '',
          'Année': c.annee || '',
          'PK Début': c.pk_debut || '',
          'Localité début': c.localite_deb || '',
          'PK Fin': c.pk_fin || '',
          'Localité fin': c.localite_fin || '',
          'Longueur': c.longueur || '',
          'Longueur traitée': c.longueur_traite || '',
          'Nature surface': c.nature_surface_display || c.nature_surface || '',
          'Montant minima': c.montant_minima || '',
          'Montant souhaité': c.montant_souhaite || '',
        }))
      }

      if (selectedExports.utilisateurs) {
        const usersData = await fetchUserManagement()
        data.utilisateurs = usersData.users.map((u: any) => ({
          'ID': u.id || '',
          'Nom d\'utilisateur': u.username || '',
          'Email': u.email || '',
          'Téléphone': u.phone_number || '',
          'Prénom': u.first_name || '',
          'Nom': u.last_name || '',
          'Actif': u.is_active ? 'Oui' : 'Non',
          'Staff': u.is_staff ? 'Oui' : 'Non',
          'Superadmin': u.is_superuser ? 'Oui' : 'Non',
          'Rôles': u.roles ? u.roles.join(', ') : '',
        }))
      }

      const timestamp = new Date().toISOString().slice(0, 10)

      if (exportFormat === 'excel') {
        const workbook = XLSX.utils.book_new()

        Object.entries(data).forEach(([key, items]) => {
          if (Array.isArray(items) && items.length > 0) {
            const worksheet = XLSX.utils.json_to_sheet(items)
            XLSX.utils.book_append_sheet(workbook, worksheet, key.charAt(0).toUpperCase() + key.slice(1))
          }
        })

        XLSX.writeFile(workbook, `export_donnees_${timestamp}.xlsx`)
      } else if (exportFormat === 'pdf') {
        const doc = new jsPDF('l') // Mode paysage pour plus de largeur

        // Titres spécifiques pour chaque type de données
        const titles: Record<string, string> = {
          marches: 'Données de marché',
          bacs: 'Données des bacs de traversée',
          conventions: 'Données des conventions programme',
          utilisateurs: 'Données des utilisateurs',
        }

        let startY = 25

        Object.entries(data).forEach(([key, items]) => {
          if (Array.isArray(items) && items.length > 0) {
            // Titre de section centré
            doc.setFontSize(16)
            doc.setFont('helvetica', 'bold')
            doc.setTextColor(31, 41, 55) // Couleur primaire du projet (#1f2937)
            const title = titles[key] || key.charAt(0).toUpperCase() + key.slice(1)
            const titleWidth = doc.getTextWidth(title)
            const pageWidth = doc.internal.pageSize.getWidth()
            const xPosition = (pageWidth - titleWidth) / 2
            doc.text(title, xPosition, startY)
            startY += 10

            const headers = Object.keys(items[0])
            const rows = items.map((item: any) => Object.values(item)) as any[][]

            autoTable(doc, {
              startY: startY,
              head: [headers],
              body: rows,
              theme: 'grid',
              styles: {
                fontSize: 6,
                cellPadding: 2,
                lineWidth: 0.1,
                lineColor: [200, 200, 200],
              },
              headStyles: {
                fillColor: [31, 41, 55], // Couleur primaire du projet (#1f2937)
                fontSize: 7,
                fontStyle: 'bold',
                textColor: [255, 255, 255], // Texte blanc
              },
            })

            // Mettre à jour startY en ajoutant une estimation basée sur le nombre de lignes
            startY += Math.max(items.length * 8 + 20, 40)
          }
        })

        doc.save(`export_donnees_${timestamp}.pdf`)
      }

      setExportMenuOpen(false)
      setExportFormat(null)
      setSelectedExports({ marches: false, bacs: false, conventions: false, utilisateurs: false })
    } catch (error) {
      console.error('Export error:', error)
      alert('Erreur lors de l\'export des données.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <header className="app-header sticky-top">
      <button
        type="button"
        className="app-header__hamburger"
        aria-label="Ouvrir le menu"
        aria-controls="app-sidebar"
        aria-expanded={Boolean(mobileSidebarOpen)}
        onClick={() => onToggleMobileSidebar && onToggleMobileSidebar()}
      >
        <List size={20} />
      </button>

      <div className="app-header__left">
        <h2>{pageTitles[activePage]}</h2>
      </div>

      <div className="app-header__right d-flex align-items-center gap-3" style={{ position: 'relative' }}>
        {/* Bouton Export - Admin seulement */}
        {(isAdmin || isSuperuser) && (
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              className="app-header__notify"
              aria-label="Exporter les données"
              onClick={(e) => {
                e.stopPropagation()
                setExportMenuOpen(!exportMenuOpen)
              }}
              title="Exporter les données"
            >
              <DownloadSimple size={18} />
            </button>

          {exportMenuOpen && (
            <div
              className="notification-panel"
              style={{ width: 320, right: 0, left: 'auto', zIndex: 2000 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="notification-panel__header">
                <strong>Exporter les données</strong>
                <button
                  type="button"
                  className="notification-panel__clear-all"
                  onClick={() => setExportMenuOpen(false)}
                  title="Fermer"
                >
                  <X size={12} weight="bold" />
                </button>
              </div>

              <div style={{ padding: '12px 16px' }}>
                {/* Sélection des données */}
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', marginBottom: 8, display: 'block' }}>
                    Données à exporter :
                  </label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={selectedExports.marches}
                        onChange={(e) => setSelectedExports((prev) => ({ ...prev, marches: e.target.checked }))}
                      />
                      <span>Marchés</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={selectedExports.bacs}
                        onChange={(e) => setSelectedExports((prev) => ({ ...prev, bacs: e.target.checked }))}
                      />
                      <span>Bacs de traversée</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={selectedExports.conventions}
                        onChange={(e) => setSelectedExports((prev) => ({ ...prev, conventions: e.target.checked }))}
                      />
                      <span>Conventions</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={selectedExports.utilisateurs}
                        onChange={(e) => setSelectedExports((prev) => ({ ...prev, utilisateurs: e.target.checked }))}
                      />
                      <span>Utilisateurs</span>
                    </label>
                  </div>
                </div>

                {/* Format d'export */}
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', marginBottom: 8, display: 'block' }}>
                    Format d'export :
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      onClick={() => setExportFormat('excel')}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        padding: '8px 12px',
                        background: exportFormat === 'excel' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${exportFormat === 'excel' ? 'rgba(59, 130, 246, 0.4)' : 'var(--border)'}`,
                        borderRadius: 8,
                        color: exportFormat === 'excel' ? '#60a5fa' : 'var(--text)',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <FileXls size={16} />
                      <span>Excel</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setExportFormat('pdf')}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        padding: '8px 12px',
                        background: exportFormat === 'pdf' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${exportFormat === 'pdf' ? 'rgba(59, 130, 246, 0.4)' : 'var(--border)'}`,
                        borderRadius: 8,
                        color: exportFormat === 'pdf' ? '#60a5fa' : 'var(--text)',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <FilePdf size={16} />
                      <span>PDF</span>
                    </button>
                  </div>
                </div>

                {/* Bouton d'export */}
                <button
                  type="button"
                  onClick={handleExport}
                  disabled={!exportFormat || isExporting}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '10px 16px',
                    background: !exportFormat || isExporting ? 'var(--border)' : 'var(--primary)',
                    border: 'none',
                    borderRadius: 8,
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: !exportFormat || isExporting ? 'not-allowed' : 'pointer',
                  }}
                >
                  {isExporting ? (
                    <>
                      <span>Export en cours...</span>
                    </>
                  ) : (
                    <>
                      <DownloadSimple size={16} weight="bold" />
                      <span>Exporter</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
          </div>
        )}

        <div style={{ position: 'relative' }}>
          <button
            type="button"
            className="app-header__notify"
            aria-label="Notifications"
            onClick={(e) => {
              e.stopPropagation()
              if (window.innerWidth <= 900) {
                window.location.hash = buildHash({ page: 'notifications', tab: null })
                return
              }
              setIsOpen((value) => !value)
            }}
          >
            <Bell size={18} />
          </button>
          {unreadCount > 0 && (
            <span className="app-header__notify-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>
          )}

          {isOpen && (
            <div className="notification-panel" aria-live="polite" onClick={(e) => e.stopPropagation()}>
              <div className="notification-panel__header">
                <strong>Notifications</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {unreadCount > 0 && (
                    <button type="button" className="notification-panel__mark-read" onClick={handleMarkAsRead} title="Tout marquer comme lu">
                      <Check size={12} /> Lu
                    </button>
                  )}
                  {notifications.length > 0 && (
                    <button type="button" className="notification-panel__clear-all" onClick={handleClearAll} title="Effacer toutes les notifications">
                      <X size={12} weight="bold" /> Effacer
                    </button>
                  )}
                </div>
              </div>

              {notifications.length === 0 ? (
                <div className="notification-panel__empty">Aucune notification.</div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`notification-item${notification.is_read ? '' : ' notification-item--unread'}`}
                    onClick={() => void handleNotificationClick(notification)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        void handleNotificationClick(notification)
                      }
                    }}
                    style={{ cursor: 'pointer', position: 'relative' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                      <div className="notification-item__title">{notification.title}</div>
                      <button
                        type="button"
                        className="notification-item__delete"
                        title="Effacer cette notification"
                        onClick={(e) => {
                          e.stopPropagation()
                          void handleDeleteNotification(notification)
                        }}
                      >
                        <X size={13} weight="bold" />
                      </button>
                    </div>
                    <div className="notification-item__message">{notification.message}</div>
                    <div className="notification-item__time">
                      {new Date(notification.created_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <ProfileMenu />

        <div className="app-header__actions">
          <button 
            type="button" 
            className="app-header__logout" 
            onClick={() => setLogoutConfirmOpen(true)} 
            aria-label="Se déconnecter" 
            title="Se déconnecter"
            style={{ display: isMobile ? 'none' : 'flex' }}
          >
            <SignOut size={17} />
          </button>
        </div>
      </div>

      {logoutConfirmOpen && onLogout && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.52)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            zIndex: 2000,
          }}
          onClick={() => setLogoutConfirmOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 420,
              background: 'var(--panel)',
              border: '1px solid var(--border)',
              borderRadius: 18,
              padding: 20,
              boxShadow: 'var(--shadow-md)',
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div style={{ display: 'grid', gap: 8, marginBottom: 18 }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-strong)' }}>Déconnexion</div>
              <div style={{ color: 'var(--muted)', lineHeight: 1.5 }}>
                Voulez-vous vraiment vous déconnecter ?
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setLogoutConfirmOpen(false)}
                style={{
                  border: '1px solid var(--border)',
                  background: 'transparent',
                  color: 'var(--text)',
                  borderRadius: 10,
                  padding: '10px 14px',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => {
                  setLogoutConfirmOpen(false)
                  onLogout()
                }}
                style={{
                  background: 'var(--danger)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 10,
                  padding: '10px 14px',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                Oui, me déconnecter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast de confirmation — décision IA approuvée, chef de projet notifié */}
      {agentToast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 99998,
            background: 'var(--panel)',
            border: '1px solid var(--border)',
            borderLeft: '4px solid var(--success)',
            borderRadius: 10,
            padding: '12px 18px',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            minWidth: 280,
            maxWidth: 380,
            animation: 'fadeInUp 0.25s ease',
          }}
        >
          <CheckCircle size={18} weight="fill" style={{ color: 'var(--success)', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>
              Notification envoyée
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
              {agentToast}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAgentToast(null)}
            style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', padding: 2, flexShrink: 0 }}
            aria-label="Fermer"
          >
            ×
          </button>
        </div>
      )}

      {/* Modal de notification de retard */}
      {retardModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
          onClick={() => setRetardModal(null)}
        >
          <div
            style={{
              background: 'var(--panel)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              padding: 24,
              maxWidth: 400,
              width: '100%',
              boxShadow: 'var(--shadow-md)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(239, 68, 68, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <WarningCircle size={24} weight="fill" style={{ color: '#ef4444' }} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' }}>
                  Marché en retard
                </h3>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                  {new Date(retardModal.created_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-strong)', marginBottom: 8 }}>
                {retardModal.title}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}>
                {retardModal.message}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setRetardModal(null)}
                style={{
                  padding: '8px 16px',
                  background: 'var(--border)',
                  border: 'none',
                  borderRadius: 8,
                  color: 'var(--text)',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Fermer
              </button>
              {retardModal.related_model === 'Marche' && retardModal.related_id && (
                <button
                  type="button"
                  onClick={() => {
                    window.location.hash = buildHash({ page: 'travaux', tab: null, detailId: retardModal.related_id, detailTab: 'rapport' })
                    setRetardModal(null)
                  }}
                  style={{
                    padding: '8px 16px',
                    background: '#ef4444',
                    border: 'none',
                    borderRadius: 8,
                    color: '#fff',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Voir le marché
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}


