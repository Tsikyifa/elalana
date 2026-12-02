import { useEffect, useState } from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { AgentChatWidget } from '../AgentChatWidget'
import type { ReactNode } from 'react'
import type { AppPage } from '../../App'
import { MOBILE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery'

type LayoutProps = {
  children: ReactNode
  activePage: AppPage
  onPageChange: (page: AppPage) => void
  onLogout?: () => void
  canManageUsers?: boolean
  userRoles?: string[]
  userDisplayName?: string
  userAvatarUrl?: string | null
  isSuperuser?: boolean
}

export function Layout({ children, activePage, onPageChange, onLogout, canManageUsers = false, userRoles = [], userDisplayName, userAvatarUrl = null, isSuperuser = false }: LayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const isAdminOrSuperadmin = isSuperuser || userRoles.includes('admin') || userRoles.includes('superadmin')

  // Retour au format desktop (rotation, redimensionnement) : on referme le tiroir,
  // sinon il resterait en position fixed par-dessus le contenu.
  useEffect(() => {
    if (!isMobile) setMobileSidebarOpen(false)
  }, [isMobile])

  // Échap referme le tiroir, comme n'importe quel panneau modal.
  useEffect(() => {
    if (!mobileSidebarOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileSidebarOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileSidebarOpen])

  return (
    <div className="layout-shell">
      <Sidebar
        activePage={activePage}
        onPageChange={onPageChange}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        canManageUsers={canManageUsers}
        userRoles={userRoles}
        userDisplayName={userDisplayName}
        userAvatarUrl={userAvatarUrl}
        isSuperuser={isSuperuser}
        onLogout={onLogout}
      />
      <div className="layout-content">
        <Header
          activePage={activePage}
          onLogout={onLogout}
          mobileSidebarOpen={mobileSidebarOpen}
          onToggleMobileSidebar={() => setMobileSidebarOpen((s) => !s)}
          isAdmin={userRoles.includes('admin')}
          isSuperuser={isSuperuser}
        />
        <main>{children}</main>
      </div>
      {isAdminOrSuperadmin && activePage !== 'agent' && <AgentChatWidget />}
    </div>
  )
}
