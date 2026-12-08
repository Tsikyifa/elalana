import { useCallback, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  AnchorSimple,
  Archive,
  Bell,
  BookOpen,
  Briefcase,
  ChartBar,
  Check,
  Compass,
  House,
  MapTrifold,
  Robot,
  ShieldCheck,
  Sparkle,
  UserCircle,
  X,
} from '@phosphor-icons/react'
import './AppOnboarding.css'

const ONBOARDING_STORAGE_PREFIX = 'elalana-onboarding-v1'

export function getOnboardingStorageKey(userId?: number | null): string {
  return userId ? `${ONBOARDING_STORAGE_PREFIX}:${userId}` : `${ONBOARDING_STORAGE_PREFIX}:default`
}

export function hasCompletedOnboarding(userId?: number | null): boolean {
  try {
    return window.localStorage.getItem(getOnboardingStorageKey(userId)) === 'done'
  } catch {
    return false
  }
}

export function markOnboardingCompleted(userId?: number | null): void {
  try {
    window.localStorage.setItem(getOnboardingStorageKey(userId), 'done')
  } catch {
    // Ignorer si localStorage est indisponible
  }
}

type OnboardingStep = {
  id: string
  badge: string
  title: string
  description: string
  highlights?: string[]
  targetSelector?: string | null
  icon: ReactNode
}

type SpotlightRect = {
  top: number
  left: number
  width: number
  height: number
}

type AppOnboardingProps = {
  userId?: number | null
  userDisplayName?: string
  userRoles?: string[]
  isSuperuser?: boolean
  isMobile?: boolean
  isOpen: boolean
  onClose: () => void
  onSidebarStepChange?: (isSidebarStep: boolean) => void
}

function getRoleSummaryLabel(userRoles: string[], isSuperuser: boolean): string {
  if (isSuperuser) return 'Superadministrateur'
  if (userRoles.includes('admin') || userRoles.includes('superadmin')) return 'Administrateur'
  if (userRoles.includes('chef_de_projet')) return 'Chef de projet'
  if (userRoles.includes('drtp')) return 'DRTP / Gestionnaire de référence'
  if (userRoles.includes('visiteur')) return 'Visiteur (lecture seule)'
  return 'Utilisateur'
}

export function AppOnboarding({
  userId,
  userDisplayName = 'Utilisateur',
  userRoles = [],
  isSuperuser = false,
  isMobile = false,
  isOpen,
  onClose,
  onSidebarStepChange,
}: AppOnboardingProps) {
  const [stepIndex, setStepIndex] = useState(0)
  const [spotlightRect, setSpotlightRect] = useState<SpotlightRect | null>(null)
  const [cardStyle, setCardStyle] = useState<{ top?: number; left?: number }>({})

  const isAdmin = isSuperuser || userRoles.includes('admin') || userRoles.includes('superadmin')
  const isProjectManager = userRoles.includes('chef_de_projet') && !isAdmin
  const roleLabel = getRoleSummaryLabel(userRoles, isSuperuser)

  // Étapes du sidebar pour détecter quand l'ouvrir
  const sidebarStepIds = ['sidebar', 'dashboard', 'travaux', 'carto', 'bac', 'cp', 'annuaire', 'admin', 'archives', 'profile']

  const steps = useMemo<OnboardingStep[]>(() => {
    const list: OnboardingStep[] = [
      {
        id: 'welcome',
        badge: 'Bienvenue sur e-Lalana',
        title: `Bonjour ${userDisplayName}`,
        description:
          'Voici un aperçu rapide de votre espace de suivi des infrastructures routières. Vous pouvez suivre cette visite en quelques secondes ou la passer à tout moment.',
        highlights: isProjectManager
          ? [
              'Suivez vos marchés attribués et leurs avancements',
              'Déposez vos relevés (physique, financier, photos/PDF)',
              'Visualisez vos tronçons PK sur la cartographie',
            ]
          : isAdmin
            ? [
                'Pilotez l’ensemble des marchés, bacs et conventions',
                'Validez les comptes utilisateurs et gérez les archives',
                'Interrogez l’Assistant IA ELALANA sur vos chantiers',
              ]
            : [
                'Consultez les indicateurs clés et l’état des chantiers',
                'Explorez la cartographie, les bacs, conventions et annuaire',
                'Recevez les alertes et notifications en temps réel',
              ],
        targetSelector: null,
        icon: <Sparkle size={22} weight="fill" />,
      },
      {
        id: 'sidebar',
        badge: 'Navigation',
        title: 'Menu principal adapté à votre rôle',
        description: isProjectManager
          ? 'Votre barre latérale regroupe uniquement les modules nécessaires à votre périmètre : Tableau de bord, Avancement et Cartographie.'
          : 'Utilisez le menu latéral pour naviguer rapidement entre les différents modules de la plateforme. Sur ordinateur, vous pouvez aussi le réduire en cliquant sur le logo.',
        targetSelector: '#app-sidebar .sidebar__nav',
        icon: <Compass size={22} weight="bold" />,
      },
      {
        id: 'dashboard',
        badge: 'Pilotage',
        title: 'Tableau de bord',
        description:
          'Retrouvez ici la synthèse globale : nombre de marchés, avancements moyens (physique, financier, temporel), graphiques et alertes de retard.',
        targetSelector: '[data-onboarding="nav-dashboard"]',
        icon: <House size={22} weight="bold" />,
      },
      {
        id: 'travaux',
        badge: 'Chantiers',
        title: 'Suivi des travaux et avancements',
        description: isProjectManager
          ? 'Accédez à vos marchés assignés, cliquez sur « Nouveau relevé d’avancement » pour mettre à jour les taux, joindre des justificatifs ou participer aux discussions.'
          : 'Consultez la liste des marchés (PPM), les travaux glissés, l’historique des avancements, les ordres de service et les discussions.',
        targetSelector: '[data-onboarding="nav-travaux"]',
        icon: <Briefcase size={22} weight="bold" />,
      },
      {
        id: 'carto',
        badge: 'SIG & PK',
        title: 'Cartographie du réseau routier',
        description:
          'Visualisez chaque axe routier et les segments de marché découpés par PK avec un code couleur selon leur état (à jour, en retard, en passation).',
        targetSelector: '[data-onboarding="nav-cartographie"]',
        icon: <MapTrifold size={22} weight="bold" />,
      },
    ]

    // Étapes supplémentaires pour admin et visiteur (pas pour chef_de_projet)
    if (!isProjectManager) {
      list.push({
        id: 'bac',
        badge: 'Ouvrages',
        title: 'Bacs fluviaux',
        description:
          'Consultez l\'état opérationnel des bacs (en service, hors service, en maintenance) et les informations techniques de chaque franchissement.',
        targetSelector: '[data-onboarding="nav-bac"]',
        icon: <AnchorSimple size={22} weight="bold" />,
      })

      list.push({
        id: 'cp',
        badge: 'Planification',
        title: 'Conventions de Programme',
        description:
          'Accédez au plan pluriannuel des travaux : tronçons programmés, longueurs, budgets souhaités et minima par année budgétaire.',
        targetSelector: '[data-onboarding="nav-cp"]',
        icon: <ChartBar size={22} weight="bold" />,
      })

      list.push({
        id: 'annuaire',
        badge: 'Référentiel',
        title: 'Annuaire des intervenants',
        description:
          'Retrouvez la liste des entreprises, responsables techniques et contacts des différents intervenants sur les projets routiers.',
        targetSelector: '[data-onboarding="nav-annuaire"]',
        icon: <BookOpen size={22} weight="bold" />,
      })
    }

    if (isAdmin) {
      list.push({
        id: 'admin',
        badge: 'Administration',
        title: 'Gestion des utilisateurs',
        description:
          'Validez les nouvelles inscriptions, attribuez les rôles (Admin, Chef de projet, DRTP, Visiteur) et gérez les comptes de la plateforme.',
        targetSelector: '[data-onboarding="nav-users"]',
        icon: <ShieldCheck size={22} weight="bold" />,
      })

      list.push({
        id: 'archives',
        badge: 'Archives',
        title: 'Archives et restauration',
        description:
          'Consultez et restaurez des éléments archivés (marchés, intervenants, doléances) si nécessaire. Les archives gardent une trace historique des données.',
        targetSelector: '[data-onboarding="nav-archives"]',
        icon: <Archive size={22} weight="bold" />,
      })

      list.push({
        id: 'profile',
        badge: 'Personnalisation',
        title: 'Profil, thème et aide',
        description:
          'Cliquez sur votre profil pour modifier vos informations ou photo, et passez en mode clair/sombre en haut à droite.',
        targetSelector: '[data-onboarding="sidebar-profile"]',
        icon: <UserCircle size={22} weight="bold" />,
      })

      list.push({
        id: 'chatbot',
        badge: 'Intelligence Artificielle',
        title: 'Assistant IA ELALANA',
        description:
          'Posez vos questions en français (marchés en retard, budgets par région, état des bacs, statistiques…) depuis ce bouton flottant déplaçable.',
        targetSelector: '[data-onboarding="agent-fab"]',
        icon: <Robot size={22} weight="bold" />,
      })
    }

    list.push({
      id: 'notifications',
      badge: 'Alertes & Suivi',
      title: isAdmin ? 'Notifications et exports' : 'Notifications en temps réel',
      description: isAdmin
        ? 'Suivez les nouveaux avancements, messages et alertes de retard depuis la cloche, et exportez vos données en Excel ou PDF à tout moment.'
        : 'Restez informé dès qu’un marché vous est assigné, qu’un message est publié ou qu’un retard est signalé.',
      targetSelector: '[data-onboarding="header-notify"]',
      icon: <Bell size={22} weight="bold" />,
    })

    return list
  }, [isAdmin, isMobile, isProjectManager, userDisplayName])

  useEffect(() => {
    if (isOpen) {
      setStepIndex(0)
    }
  }, [isOpen])

  const currentStep = steps[stepIndex] ?? steps[0]

  // Notifier le parent quand l'étape change pour ouvrir/fermer le sidebar
  useEffect(() => {
    if (onSidebarStepChange) {
      const isSidebarStep = sidebarStepIds.includes(currentStep.id)
      onSidebarStepChange(isSidebarStep)
    }
  }, [currentStep.id, onSidebarStepChange])

  const finishOnboarding = useCallback(() => {
    markOnboardingCompleted(userId)
    onClose()
  }, [onClose, userId])

  const handleNext = useCallback(() => {
    if (stepIndex >= steps.length - 1) {
      finishOnboarding()
      return
    }
    setStepIndex((prev) => prev + 1)
  }, [finishOnboarding, stepIndex, steps.length])

  const handlePrev = useCallback(() => {
    setStepIndex((prev) => Math.max(0, prev - 1))
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        finishOnboarding()
      } else if (event.key === 'ArrowRight') {
        handleNext()
      } else if (event.key === 'ArrowLeft') {
        handlePrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [finishOnboarding, handleNext, handlePrev, isOpen])

  const updatePositions = useCallback(() => {
    if (!isOpen || !currentStep?.targetSelector) {
      setSpotlightRect(null)
      setCardStyle({})
      return
    }

    const target = document.querySelector(currentStep.targetSelector) as HTMLElement | null
    if (!target) {
      setSpotlightRect(null)
      setCardStyle({})
      return
    }

    const rect = target.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) {
      setSpotlightRect(null)
      setCardStyle({})
      return
    }

    const pad = 6
    const spot: SpotlightRect = {
      top: Math.max(4, rect.top - pad),
      left: Math.max(4, rect.left - pad),
      width: rect.width + pad * 2,
      height: rect.height + pad * 2,
    }
    setSpotlightRect(spot)

    const vw = window.innerWidth
    const vh = window.innerHeight
    const cardW = Math.min(410, vw - 32)
    const cardH = 265
    const gap = 16

    let top = spot.top
    let left = spot.left + spot.width + gap

    // Si l'élément est le profil ou les archives (en bas du sidebar), placer la carte au-dessus avec plus d'espace
    const isBottomSidebarElement = currentStep.id === 'profile' || currentStep.id === 'archives'
    if (isBottomSidebarElement || spot.top + spot.height > vh * 0.6) {
      top = spot.top - cardH - gap - 50 // Plus d'espace au-dessus
      left = Math.min(Math.max(16, spot.left + spot.width / 2 - cardW / 2), vw - cardW - 16)
    } else {
      // Sinon, logique normale : à droite, puis à gauche si pas de place
      if (left + cardW > vw - 16) {
        const tryLeft = spot.left - cardW - gap
        if (tryLeft >= 16) {
          left = tryLeft
        } else {
          left = Math.min(Math.max(16, spot.left + spot.width / 2 - cardW / 2), vw - cardW - 16)
          if (spot.top + spot.height + gap + cardH <= vh - 16) {
            top = spot.top + spot.height + gap
          } else {
            top = Math.max(16, spot.top - cardH - gap)
          }
        }
      }
    }

    top = Math.min(Math.max(16, top), Math.max(16, vh - cardH - 16))
    left = Math.min(Math.max(16, left), Math.max(16, vw - cardW - 16))
    setCardStyle({ top, left })
  }, [currentStep, isOpen])

  useLayoutEffect(() => {
    if (!isOpen) return
    if (currentStep?.targetSelector) {
      const target = document.querySelector(currentStep.targetSelector) as HTMLElement | null
      target?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
    }
    updatePositions()
    const timer = window.setTimeout(updatePositions, 120)
    window.addEventListener('resize', updatePositions)
    window.addEventListener('scroll', updatePositions, true)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', updatePositions)
      window.removeEventListener('scroll', updatePositions, true)
    }
  }, [currentStep, isOpen, updatePositions])

  if (!isOpen || !currentStep) return null

  const isCentered = !spotlightRect
  const isFirst = stepIndex === 0
  const isLast = stepIndex === steps.length - 1
  const progressPct = ((stepIndex + 1) / steps.length) * 100

  return (
    <div
      className="onboarding-layer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      {spotlightRect ? (
        <div
          className="onboarding-spotlight"
          style={{
            top: spotlightRect.top,
            left: spotlightRect.left,
            width: spotlightRect.width,
            height: spotlightRect.height,
          }}
        />
      ) : (
        <div className="onboarding-backdrop" />
      )}

      <div
        className={`onboarding-card${isCentered ? ' onboarding-card--centered' : ''}`}
        style={isCentered ? undefined : cardStyle}
      >
        <div className="onboarding-card__top">
          <span className="onboarding-card__badge">{currentStep.badge}</span>
          <button
            type="button"
            className="onboarding-card__close"
            onClick={finishOnboarding}
            aria-label="Fermer la visite guidée"
            title="Fermer"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        <div className="onboarding-card__hero">
          {isFirst ? (
            <img src="/logomtp.png" alt="Logo MTP" className="onboarding-card__logo" />
          ) : (
            <div className="onboarding-card__icon-box">{currentStep.icon}</div>
          )}
          <div>
            <h3 id="onboarding-title" className="onboarding-card__title">
              {currentStep.title}
            </h3>
            {isFirst && <span className="onboarding-card__role">Rôle : {roleLabel}</span>}
          </div>
        </div>

        <p className="onboarding-card__body">{currentStep.description}</p>

        {currentStep.highlights && currentStep.highlights.length > 0 && (
          <ul className="onboarding-card__highlights">
            {currentStep.highlights.map((item) => (
              <li key={item}>
                <span className="onboarding-card__highlights-dot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="onboarding-card__progress-track" aria-hidden="true">
          <div className="onboarding-card__progress-bar" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="onboarding-card__footer">
          <span className="onboarding-card__step-count">
            Étape {stepIndex + 1} / {steps.length}
          </span>

          <div className="onboarding-card__actions">
            {!isLast && (
              <button
                type="button"
                className="onboarding-btn onboarding-btn--ghost"
                onClick={finishOnboarding}
              >
                Passer
              </button>
            )}
            {!isFirst && (
              <button
                type="button"
                className="onboarding-btn onboarding-btn--ghost"
                onClick={handlePrev}
              >
                <ArrowLeft size={14} weight="bold" />
                <span>Précédent</span>
              </button>
            )}
            <button
              type="button"
              className="onboarding-btn onboarding-btn--primary"
              onClick={handleNext}
            >
              {isLast ? (
                <>
                  <Check size={14} weight="bold" />
                  <span>Terminer</span>
                </>
              ) : (
                <>
                  <span>{isFirst ? 'Démarrer' : 'Suivant'}</span>
                  <ArrowRight size={14} weight="bold" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
