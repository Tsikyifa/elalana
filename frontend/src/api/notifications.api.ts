import { apiDelete, apiGet, apiPost } from './client'

export type NotificationItem = {
  id: number
  type: string
  title: string
  message: string
  related_model?: string | null
  related_id?: string | null
  is_read: boolean
  created_at: string
  read_at?: string | null
}

export async function fetchNotifications(after?: string | null): Promise<NotificationItem[]> {
  const query = new URLSearchParams()
  if (after) {
    query.append('after', after)
  }
  const suffix = query.toString() ? `?${query.toString()}` : ''
  return apiGet<NotificationItem[]>(`/notifications/${suffix}`)
}

export async function fetchUnreadNotificationsCount(): Promise<number> {
  const response = await apiGet<{ count: number }>('/notifications/unread-count/')
  return response.count
}

export async function markNotificationsRead(): Promise<{ success: boolean; count: number }> {
  return apiPost<{ success: boolean; count: number }>('/notifications/mark-read/', {})
}

export async function markNotificationRead(id: number): Promise<{ success: boolean; count: number }> {
  return apiPost<{ success: boolean; count: number }>('/notifications/mark-read/', { id })
}

export async function deleteNotification(id: number): Promise<void> {
  return apiDelete(`/notifications/${id}/`)
}

export async function clearAllNotifications(): Promise<{ success: boolean; count: number }> {
  return apiPost<{ success: boolean; count: number }>('/notifications/clear-all/', {})
}
