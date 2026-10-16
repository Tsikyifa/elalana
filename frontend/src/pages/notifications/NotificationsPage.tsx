import { useEffect, useState } from 'react'
import { Bell, CheckCircle, Clock, X } from '@phosphor-icons/react'
import {
  fetchNotifications,
  fetchUnreadNotificationsCount,
  markNotificationRead,
  markNotificationsRead,
  deleteNotification,
  clearAllNotifications,
  type NotificationItem,
} from '../../api/notifications.api'
import { buildHash } from '../../routes/hashRoute'

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [loading, setLoading] = useState(true)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const [items, count] = await Promise.all([
          fetchNotifications(),
          fetchUnreadNotificationsCount(),
        ])

        if (!cancelled) {
          setNotifications(items)
          setUnreadCount(count)
        }
      } catch (error) {
        console.warn('notifications page load failed', error)
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void load()

    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'hidden') {
        void load()
      }
    }, 5000)

    const onVisibilityChange = () => {
      if (document.visibilityState !== 'hidden') {
        void load()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      cancelled = true
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  const handleNotificationClick = async (notification: NotificationItem) => {
    if (!notification.is_read) {
      try {
        const response = await markNotificationRead(notification.id)
        if (response.success) {
          setNotifications((current) => current.map((item) => item.id === notification.id ? { ...item, is_read: true } : item))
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
  }

  const handleMarkAllRead = async () => {
    try {
      const response = await markNotificationsRead()
      if (response.success) {
        setNotifications((current) => current.map((item) => ({ ...item, is_read: true })))
        setUnreadCount(0)
      }
    } catch (error) {
      console.warn('mark all notifications read failed', error)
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

  return (
    <div style={{ display: 'grid', gap: 12, padding: 0, color: 'var(--text)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', padding: '0 0 4px' }}>
        <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{unreadCount} non lues</div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void handleMarkAllRead()}
              style={{ background: 'transparent', color: 'var(--primary-strong)', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 12px', fontWeight: 700, cursor: 'pointer' }}
            >
              Tout marquer lu
            </button>
          )}

          {notifications.length > 0 && (
            <button
              type="button"
              onClick={() => void handleClearAll()}
              style={{ background: 'transparent', color: '#ef4444', border: '1px solid var(--border)', borderRadius: 10, padding: '8px 12px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <X size={15} weight="bold" /> Tout effacer
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div style={{ color: 'var(--muted)', padding: '12px 0' }}>Chargement des notifications…</div>
      ) : notifications.length === 0 ? (
        <div style={{ border: '1px dashed var(--border-strong)', borderRadius: 12, padding: 24, textAlign: 'center', color: 'var(--muted)', background: 'transparent' }}>
          Aucune notification pour le moment.
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {notifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => void handleNotificationClick(notification)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  void handleNotificationClick(notification)
                }
              }}
              style={{
                textAlign: 'left',
                width: '100%',
                border: `1px solid ${notification.is_read ? 'var(--border)' : 'rgba(59,130,246,0.35)'}`,
                background: notification.is_read ? 'transparent' : 'rgba(59,130,246,0.04)',
                borderRadius: 12,
                padding: '14px 12px',
                cursor: 'pointer',
                color: 'var(--text)',
                transition: 'border-color 0.2s, background 0.2s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 8 }}>
                <strong style={{ fontSize: '0.98rem' }}>{notification.title}</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {!notification.is_read && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(59, 130, 246, 0.12)', color: 'var(--primary-strong)', borderRadius: 999, padding: '4px 8px', fontSize: '0.72rem', fontWeight: 700 }}>
                      <CheckCircle size={12} />
                      Nouveau
                    </span>
                  )}
                  <button
                    type="button"
                    title="Effacer cette notification"
                    onClick={(e) => {
                      e.stopPropagation()
                      void handleDeleteNotification(notification)
                    }}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--muted)',
                      cursor: 'pointer',
                      padding: '4px 6px',
                      borderRadius: 6,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#ef4444'
                      e.currentTarget.style.background = 'rgba(239,68,68,0.1)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--muted)'
                      e.currentTarget.style.background = 'transparent'
                    }}
                  >
                    <X size={16} weight="bold" />
                  </button>
                </div>
              </div>

              <div style={{ color: 'var(--muted)', lineHeight: 1.5 }}>{notification.message}</div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--muted)', marginTop: 10, fontSize: '0.78rem' }}>
                <Clock size={14} />
                {new Date(notification.created_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
