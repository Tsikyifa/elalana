import { useEffect, useRef, useState } from 'react'
import type { AppPage } from '../../App'
import { Bell, SignOut, List, Check, X } from '@phosphor-icons/react'
import {
  fetchNotifications,
  fetchUnreadNotificationsCount,
  markNotificationRead,
  markNotificationsRead,
  deleteNotification,
  clearAllNotifications,
  type NotificationItem,
} from '../../api/notifications.api'
import { ProfileMenu } from './ProfileMenu'
import { buildHash } from '../../routes/hashRoute'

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
}

type HeaderProps = {
  activePage: AppPage
  onLogout?: () => void
  mobileSidebarOpen?: boolean
  onToggleMobileSidebar?: () => void
}

export function Header({ activePage, onLogout, mobileSidebarOpen, onToggleMobileSidebar }: HeaderProps) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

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

    return () => {
      cancelled = true
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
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
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            className="app-header__notify"
            aria-label="Notifications"
            onClick={() => {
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
            <div className="notification-panel" aria-live="polite">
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
          <button type="button" className="app-header__logout" onClick={onLogout} aria-label="Se déconnecter" title="Se déconnecter">
            <SignOut size={17} />
          </button>
        </div>
      </div>
    </header>
  )
}


