import { useEffect, useState } from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { AgentChatWidget } from '../AgentChatWidget'
import { AppOnboarding } from '../onboarding/AppOnboarding'
import type { ReactNode } from 'react'
import type { AppPage } from '../../App'
import { MOBILE_QUERY, useMediaQuery } from '../../hooks/useMediaQuery'

type LayoutProps = {
  children: ReactNode
  activePage: AppPage
  onPageChange: (page: AppPage) => void
  onLogout?: () => void
  canManageUsers?: boolean
  userId?: number | null
  userRoles?: string[]
  userDisplayName?: string
  userAvatarUrl?: string | null
  isSuperuser?: boolean
  onboardingOpen?: boolean
  onOpenOnboarding?: () => void
  onCloseOnboarding?: () => void
}

export function Layout({
  children,
  activePage,
  onPageChange,
  onLogout,
  canManageUsers = false,
  userId = null,
  userRoles = [],
  userDisplayName,
  userAvatarUrl = null,
  isSuperuser = false,
  onboardingOpen = false,
  onOpenOnboarding,
  onCloseOnboarding,
}: LayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [isSidebarStep, setIsSidebarStep] = useState(false)
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const isAdminOrSuperadmin = isSuperuser || userRoles.includes('admin') || userRoles.includes('superadmin')

  // Ouvrir/fermer le sidebar pendant les étapes du sidebar (mobile uniquement)
  useEffect(() => {
    if (onboardingOpen && isSidebarStep && isMobile && !mobileSidebarOpen) {
      // Sur mobile, ouvrir le drawer automatiquement pendant l'onboarding
      setMobileSidebarOpen(true)
    } else if (onboardingOpen && !isSidebarStep && mobileSidebarOpen && isMobile) {
      // Fermer le drawer quand on quitte les étapes sidebar (pendant l'onboarding)
      setMobileSidebarOpen(false)
    }
  }, [isSidebarStep, isMobile, mobileSidebarOpen, onboardingOpen])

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
        onboardingActive={onboardingOpen}
      />
      <div className="layout-content">
        <Header
          activePage={activePage}
          onLogout={onLogout}
          onOpenOnboarding={onOpenOnboarding}
          onboardingOpen={onboardingOpen}
          mobileSidebarOpen={mobileSidebarOpen}
          onToggleMobileSidebar={() => setMobileSidebarOpen((s) => !s)}
          isAdmin={userRoles.includes('admin')}
          isSuperuser={isSuperuser}
        />
        <main>{children}</main>
      </div>
      {isAdminOrSuperadmin && activePage !== 'agent' && <AgentChatWidget />}
      {onCloseOnboarding && (
        <AppOnboarding
          userId={userId}
          userDisplayName={userDisplayName}
          userRoles={userRoles}
          isSuperuser={isSuperuser}
          isMobile={isMobile}
          isOpen={onboardingOpen}
          onClose={onCloseOnboarding}
          onSidebarStepChange={setIsSidebarStep}
        />
      )}
    </div>
  )
}
