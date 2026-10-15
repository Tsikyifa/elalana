import { useEffect, useRef, useState } from 'react'
import type { AppPage } from '../../App'
import { Bell, SignOut, List, Check } from '@phosphor-icons/react'
import { fetchNotifications, fetchUnreadNotificationsCount, markNotificationRead, markNotificationsRead, type NotificationItem } from '../../api/notifications.api'
import { ProfileMenu } from './ProfileMenu'
import { buildHash } from '../../routes/hashRoute'

const NOTIFICATION_POLL_MS = 15000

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
  const latestNotificationDateRef = useRef<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadNotifications() {
      try {
        const since = latestNotificationDateRef.current
        const [items, count] = await Promise.all([
          fetchNotifications(since),
          fetchUnreadNotificationsCount(),
        ])

        if (cancelled) return

        setNotifications((current) => {
          if (!since) {
            return items.slice(0, 10)
          }

          const seen = new Set(current.map((item) => String(item.id)))
          const merged = [...current]
          for (const item of items) {
            if (!seen.has(String(item.id))) {
              merged.unshift(item)
              seen.add(String(item.id))
            }
          }
          return merged.slice(0, 10)
        })

        setUnreadCount(count)
        if (items.length > 0) {
          latestNotificationDateRef.current = items[0]?.created_at ?? latestNotificationDateRef.current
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
                {unreadCount > 0 && (
                  <button type="button" className="notification-panel__mark-read" onClick={handleMarkAsRead}>
                    <Check size={12} /> Marquer lu
                  </button>
                )}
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
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="notification-item__title">{notification.title}</div>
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


