/**
 * Navigation par hash : l'URL est la seule source de vérité.
 * Elle survit à un rafraîchissement (F5), alimente l'historique du navigateur
 * et rend les pages partageables.
 * Exemples : #/dashboard, #/travaux, #/travaux/avancement
 */

export const APP_PAGES = ['dashboard', 'travaux', 'cartographie', 'annuaire', 'bac', 'cp', 'profile', 'users', 'notifications', 'archives', 'agent'] as const
export type AppPage = (typeof APP_PAGES)[number]

export const TRAVAUX_TABS = ['ppm', 'glissements', 'avancement'] as const
export type TravauxTab = (typeof TRAVAUX_TABS)[number]

/**
 * La connexion a sa propre URL. Sans elle, l'écran de login n'existait que dans
 * l'état React : un F5 ne pouvait pas y revenir et retombait sur l'accueil.
 */
export const LOGIN_PAGE = 'login'
export type LoginPage = typeof LOGIN_PAGE

export const REGISTER_PAGE = 'register'
export type RegisterPage = typeof REGISTER_PAGE

export const FORGOT_PASSWORD_PAGE = 'forgot-password'
export type ForgotPasswordPage = typeof FORGOT_PASSWORD_PAGE

export type DetailTab = 'detail' | 'rapport' | 'discussion'

export type Route =
  /** Routes sans Layout et sans onglet. */
  | { page: LoginPage; tab: null; detailId?: null; detailTab?: null }
  | { page: RegisterPage; tab: null; detailId?: null; detailTab?: null }
  | { page: ForgotPasswordPage; tab: null; detailId?: null; detailTab?: null }
  | { page: AppPage; tab: TravauxTab | null; detailId?: string | null; detailTab?: DetailTab | null }

export const DEFAULT_PAGE: AppPage = 'dashboard'

function isAppPage(value: string | undefined): value is AppPage {
  return value !== undefined && (APP_PAGES as readonly string[]).includes(value)
}

function isTravauxTab(value: string | undefined): value is TravauxTab {
  return value !== undefined && (TRAVAUX_TABS as readonly string[]).includes(value)
}

/** Une URL inconnue retombe sur l'accueil plutôt que de casser l'affichage. */
export function parseHash(hash: string): Route {
  const [page, second, third, fourth] = hash.replace(/^#\/?/, '').split('/')

  if (page === LOGIN_PAGE) return { page: LOGIN_PAGE, tab: null, detailId: null, detailTab: null }
  if (page === REGISTER_PAGE) return { page: REGISTER_PAGE, tab: null, detailId: null, detailTab: null }
  if (page === FORGOT_PASSWORD_PAGE) return { page: FORGOT_PASSWORD_PAGE, tab: null, detailId: null, detailTab: null }

  if (!isAppPage(page)) return { page: DEFAULT_PAGE, tab: null, detailId: null, detailTab: null }

  if (page === 'travaux') {
    if (second === 'detail' && third) {
      const detailTab = fourth && ['detail', 'rapport', 'discussion'].includes(fourth) ? fourth as DetailTab : 'detail'
      return { page: 'travaux', tab: null, detailId: third, detailTab }
    }

    return {
      page: 'travaux',
      tab: isTravauxTab(second) ? second : null,
      detailId: null,
      detailTab: null,
    }
  }

  return { page, tab: null, detailId: null, detailTab: null }
}

export function buildHash(route: Route): string {
  if (route.page === 'login') {
    return '#/login'
  }

  if (route.page === 'register') {
    return '#/register'
  }

  if (route.page === 'forgot-password') {
    return '#/forgot-password'
  }

  if (route.page === 'travaux' && route.detailId) {
    const detailSuffix = route.detailTab && route.detailTab !== 'detail' ? `/${route.detailTab}` : ''
    return `#/travaux/detail/${route.detailId}${detailSuffix}`
  }

  if (route.page === 'notifications') {
    return '#/notifications'
  }

  if (route.page === 'archives') {
    return '#/archives'
  }

  return route.tab ? `#/${route.page}/${route.tab}` : `#/${route.page}`
}

/** Route correspondant à l'URL actuellement affichée. */
export function readRoute(): Route {
  return parseHash(window.location.hash)
}
