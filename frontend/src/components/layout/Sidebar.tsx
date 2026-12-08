import { useState, useEffect } from 'react'
import type { AppPage } from '../../App'
import { AnchorSimple, Archive as ArchiveIcon, BookOpen, Briefcase, ChartBar, House, MapTrifold, SignOut, UsersThree, X } from '@phosphor-icons/react'
import { PanelLeft } from 'lucide-react'
import { MOBILE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery'
import { getMediaUrl } from '../../api/client'

const itemsBase: Array<{ key: AppPage; label: string; icon: typeof House }> = [
  { key: 'dashboard', label: 'Tableau de bord', icon: House },
  { key: 'travaux', label: 'Avancement', icon: Briefcase },
  { key: 'cartographie', label: 'Cartographie', icon: MapTrifold },
  { key: 'bac', label: 'Bac', icon: AnchorSimple },
  { key: 'cp', label: 'Convention Programme', icon: ChartBar },
  { key: 'annuaire', label: 'Annuaire', icon: BookOpen },
]

const userItem: { key: AppPage; label: string; icon: typeof House } = {
  key: 'users',
  label: 'Utilisateurs',
  icon: UsersThree,
}

const adminItem: { key: AppPage; label: string; icon: typeof House } = {
  key: 'archives',
  label: 'Archives',
  icon: ArchiveIcon,
}

type SidebarProps = {
  activePage: AppPage
  onPageChange: (page: AppPage) => void
  mobileOpen?: boolean
  onCloseMobile?: () => void
  canManageUsers?: boolean
  userRoles?: string[]
  userDisplayName?: string
  userAvatarUrl?: string | null
  isSuperuser?: boolean
  onLogout?: () => void
  onboardingActive?: boolean
}

function getVisibleMenuItems(userRoles: string[] = [], canManageUsers: boolean, isSuperuser: boolean = false) {
  const isProjectManager = userRoles.includes('chef_de_projet')
  const isAdmin = userRoles.includes('admin') || userRoles.includes('superadmin') || isSuperuser

  if (isProjectManager && !isAdmin) {
    return [
      { key: 'dashboard', label: 'Tableau de bord', icon: House },
      { key: 'travaux', label: 'Avancement', icon: Briefcase },
      { key: 'cartographie', label: 'Cartographie', icon: MapTrifold },
    ] as Array<{ key: AppPage; label: string; icon: typeof House }>
  }

  const baseItems = canManageUsers ? [...itemsBase, userItem] : itemsBase
  const adminItems = isAdmin ? [adminItem] : []
  return [...baseItems, ...adminItems]
}

function getRoleLabel(userRoles: string[] = []) {
  const rolePriority = ['admin', 'chef_de_projet', 'drtp', 'visiteur']
  const roleMap: Record<string, string> = {
    admin: 'Admin',
    chef_de_projet: 'Chef de projet',
    drtp: 'DRTP',
    visiteur: 'Visiteur',
  }

  const matchingRole = rolePriority.find((role) => userRoles.includes(role))
  return matchingRole ? roleMap[matchingRole] : 'Utilisateur'
}

export function Sidebar({ activePage, onPageChange, mobileOpen, onCloseMobile, canManageUsers = false, userRoles = [], userDisplayName, userAvatarUrl = null, isSuperuser = false, onLogout, onboardingActive = false }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false)
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const isMobileOpen = Boolean(mobileOpen)
  const [brandHovered, setBrandHovered] = useState(false)
  const items = getVisibleMenuItems(userRoles, canManageUsers, isSuperuser)
  const profileRoleLabel = getRoleLabel(userRoles)
  const profileName = userDisplayName?.trim() || 'Utilisateur'
  const profileAvatar = userAvatarUrl ? getMediaUrl(userAvatarUrl) : null
  const profileInitials = profileName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'U'

  // Le collapse est possible sur PC, sur mobile c'est un drawer
  const isCollapsed = collapsed && !isMobile

  // Bloque le scroll de la page tant que le tiroir est ouvert.
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileOpen])

  const handleToggleCollapse = () => {
    setCollapsed((value) => !value)
    setBrandHovered(false)
  }

  return (
    <>
      {isMobileOpen && <div className="sidebar__backdrop" onClick={onCloseMobile} />}
      <aside
        id="app-sidebar"
        className={`sidebar${isCollapsed ? ' sidebar--collapsed' : ''}${isMobileOpen ? ' sidebar--mobile-open' : ''}`}
        data-mobile-open={isMobileOpen}
      >
      <div className="sidebar__brand">
        <div
          className="sidebar__brand-wrap"
          onMouseEnter={() => setBrandHovered(true)}
          onMouseLeave={() => setBrandHovered(false)}
          onFocus={() => setBrandHovered(true)}
          onBlur={() => setBrandHovered(false)}
        >
          <img
            className={`sidebar__brand-mark${isCollapsed && brandHovered ? ' sidebar__brand-mark--hidden' : ''}`}
            src="/logomtp.png"
            alt="Logo MTP"
          />
          {!isCollapsed && <span>elalana</span>}

          <button
            type="button"
            className={`sidebar__collapse-toggle${isCollapsed && brandHovered ? ' sidebar__collapse-toggle--visible' : ''}`}
            aria-label={isCollapsed ? 'Agrandir la sidebar' : 'Réduire la sidebar'}
            title={isCollapsed ? 'Agrandir la sidebar' : 'Réduire la sidebar'}
            onClick={handleToggleCollapse}
            style={{ display: isMobile ? 'none' : 'inline-flex' }}
          >
            <PanelLeft size={16} />
          </button>
          {isMobile && (
            <button
              type="button"
              className="sidebar__collapse-toggle"
              aria-label="Fermer le menu"
              title="Fermer le menu"
              onClick={onCloseMobile}
              style={{ display: 'inline-flex' }}
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="sidebar__section">
        {!isCollapsed && <span className="sidebar__section-label">Menu principal</span>}
        <nav className="sidebar__nav" aria-label="Menu principal">
          {items.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.key}
                type="button"
                data-onboarding={`nav-${item.key}`}
                className={`sidebar__item${activePage === item.key ? ' sidebar__item--active' : ''}`}
                onClick={() => {
                  if (!onboardingActive) {
                    if (isMobileOpen && onCloseMobile) onCloseMobile()
                    onPageChange(item.key)
                  }
                }}
                title={isCollapsed ? item.label : undefined}
              >
                <span className="sidebar__item__icon">
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                </span>
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            )
          })}
        </nav>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', marginTop: 'auto' }}>
        <button
          type="button"
          className="sidebar__profile"
          data-onboarding="sidebar-profile"
          aria-label={`Accéder au profil de ${profileName}`}
          onClick={() => {
            if (!onboardingActive) {
              onPageChange('profile')
            }
          }}
          style={{
            background: 'transparent',
            border: 'none',
            padding: 0,
            width: '100%',
            textAlign: 'left',
            cursor: onboardingActive ? 'default' : 'pointer',
            flex: 1,
          }}
        >
          {profileAvatar ? (
            <img
              className="sidebar__avatar sidebar__avatar--image"
              src={profileAvatar}
              alt={`Profil de ${profileName}`}
              title={`Profil de ${profileName}`}
            />
          ) : (
            <div className="sidebar__avatar" aria-label={`Profil de ${profileName}`}>{profileInitials}</div>
          )}
          {!isCollapsed && (
            <div>
              <small className="sidebar__profile-role">{profileRoleLabel}</small>
              <div className="sidebar__profile-name">{profileName}</div>
            </div>
          )}
        </button>

        {/* Bouton de déconnexion - à côté du profil */}
        {onLogout && (
          <button
            type="button"
            onClick={() => setLogoutConfirmOpen(true)}
            aria-label="Se déconnecter"
            title="Se déconnecter"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
              border: '1px solid var(--border)',
              borderRadius: 8,
              background: 'var(--panel-muted)',
              color: 'var(--text-strong)',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <SignOut size={16} weight="bold" />
          </button>
        )}
      </div>
    </aside>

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
    </>
  )
}
