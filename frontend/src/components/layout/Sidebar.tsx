import { useState, useEffect } from 'react'
import type { AppPage } from '../../App'
import { AnchorSimple, Archive as ArchiveIcon, BookOpen, Briefcase, ChartBar, House, MapTrifold, UsersThree } from '@phosphor-icons/react'
import { PanelLeft } from 'lucide-react'
import { MOBILE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery'
import { ProfileMenu } from './ProfileMenu'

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

const shortcuts: Array<{ key: AppPage; label: string }> = [
  { key: 'travaux', label: 'Suivi' },
  { key: 'bac', label: 'Bacs' },
  { key: 'cp', label: 'Rapports' },
]

type SidebarProps = {
  activePage: AppPage
  onPageChange: (page: AppPage) => void
  mobileOpen?: boolean
  onCloseMobile?: () => void
  canManageUsers?: boolean
  userRoles?: string[]
  userDisplayName?: string
  isSuperuser?: boolean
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

export function Sidebar({ activePage, onPageChange, mobileOpen, onCloseMobile, canManageUsers = false, userRoles = [], userDisplayName, isSuperuser = false }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const isMobileOpen = Boolean(mobileOpen)
  const [brandHovered, setBrandHovered] = useState(false)
  const items = getVisibleMenuItems(userRoles, canManageUsers, isSuperuser)
  const profileRoleLabel = getRoleLabel(userRoles)
  const profileName = userDisplayName?.trim() || 'Utilisateur'
  const profileInitials = profileName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'U'

  // Le repli desktop n'a pas de sens dans un tiroir : on l'ignore sur mobile.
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
          >
            <PanelLeft size={16} />
          </button>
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
                className={`sidebar__item${activePage === item.key ? ' sidebar__item--active' : ''}`}
                onClick={() => {
                  if (isMobileOpen && onCloseMobile) onCloseMobile()
                  onPageChange(item.key)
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

      <div className="sidebar__shortcuts">
        {!isCollapsed && <span className="sidebar__section-label sidebar__section-label--small">Raccourcis</span>}
        <div className="sidebar__shortcut-list">
          {shortcuts.map((shortcut) => (
            <button
              key={shortcut.key}
              type="button"
              className="sidebar__shortcut"
              onClick={() => {
                if (isMobileOpen && onCloseMobile) onCloseMobile()
                onPageChange(shortcut.key)
              }}
              title={isCollapsed ? shortcut.label : undefined}
            >
              {!isCollapsed && shortcut.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar__profile">
        <div className="sidebar__avatar" aria-label={`Profil de ${profileName}`}>{profileInitials}</div>
        {!isCollapsed && (
          <div>
            <small className="sidebar__profile-role">{profileRoleLabel}</small>
            <div className="sidebar__profile-name">{profileName}</div>
          </div>
        )}
      </div>
    </aside>
    </>
  )
}
