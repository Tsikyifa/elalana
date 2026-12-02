import { Dashboard } from '../pages/dashboard/Dashboard'
import { AnnuaireList } from '../pages/travaux/annuaire/AnnuaireList'
import { BacList } from '../pages/travaux/bac/BacList'
import { ConventionProgrammeList } from '../pages/travaux/cp/ConventionProgrammeList'
import { TravauxList } from '../pages/travaux/TravauxList'
import { CartographieView } from '../pages/cartographie/CartographieView'
import MarcheDetailPage from '../pages/travaux/common/MarcheDetailPage'
import { UserManagementPage } from '../pages/users/UserManagementPage'
import { NotificationsPage } from '../pages/notifications/NotificationsPage'
import { ArchivesPage } from '../pages/archives/ArchivesPage'
import { ProfilePage } from '../pages/profile/ProfilePage'
import { AgentChatWidget } from '../components/AgentChatWidget'
import type { Route } from './hashRoute'

type AppRoutesProps = {
  route: Route
  onNavigate: (route: Route) => void
  userRoles?: string[]
  isSuperuser?: boolean
}

function isPageAllowedForUser(page: Route['page'], userRoles: string[] = [], isSuperuser: boolean = false) {
  const isProjectManager = userRoles.includes('chef_de_projet')
  const isAdmin = userRoles.includes('admin') || userRoles.includes('superadmin') || isSuperuser

  if (isProjectManager && !isAdmin) {
    return ['dashboard', 'travaux', 'cartographie', 'notifications', 'profile'].includes(page)
  }

  if (page === 'profile') {
    return true
  }

  // Archives et chatbot agent réservés aux admins / superadmins
  if ((page === 'archives' || page === 'agent') && !isAdmin) {
    return false
  }

  return true
}

export function AppRoutes({ route, userRoles = [], isSuperuser = false }: AppRoutesProps) {
  if (!isPageAllowedForUser(route.page, userRoles, isSuperuser)) {
    return <Dashboard userRoles={userRoles} />
  }

  switch (route.page) {
    case 'dashboard':
      return <Dashboard userRoles={userRoles} />
    case 'travaux':
      if (route.detailId) {
        return <MarcheDetailPage marcheId={route.detailId} initialTab={route.detailTab ?? 'detail'} />
      }
      return <TravauxList />
    case 'cartographie':
      return <CartographieView />
    case 'annuaire':
      return <AnnuaireList />
    case 'bac':
      return <BacList />
    case 'cp':
      return <ConventionProgrammeList />
    case 'profile':
      return <ProfilePage />
    case 'users':
      return <UserManagementPage />
    case 'notifications':
      return <NotificationsPage />
    case 'archives':
      return <ArchivesPage />
    case 'agent':
      return <AgentChatWidget variant="page" />
    default:
      return <Dashboard />
  }
}
