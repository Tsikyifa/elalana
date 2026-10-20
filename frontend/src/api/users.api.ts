import { apiDelete, apiGet, apiPatch, apiPost } from './client'

export type UserRoleOption = {
  id: number
  name: string
}

export type UserAccount = {
  id: number
  username: string
  email?: string
  phone_number?: string
  first_name?: string
  last_name?: string
  is_active: boolean
  is_staff: boolean
  is_superuser: boolean
  roles: string[]
}

export type UserManagementResponse = {
  users: UserAccount[]
  roles: UserRoleOption[]
}

export type CurrentUserResponse = {
  user: {
    id: number
    username: string
    email?: string
    phone_number?: string
    first_name?: string
    last_name: string
    is_staff: boolean
    is_superuser: boolean
    is_project_manager?: boolean
    is_active: boolean
    roles: string[]
  }
  can_manage_users: boolean
}

export function fetchCurrentUser(signal?: AbortSignal) {
  return apiGet<CurrentUserResponse>(`/auth/me/?_=${Date.now()}`, { signal })
}

export function fetchUserManagement(signal?: AbortSignal) {
  return apiGet<UserManagementResponse>(`/users/?_=${Date.now()}`, { signal })
}

export function createUserManagement(payload: {
  username: string
  email?: string
  phone_number?: string
  password: string
  first_name?: string
  last_name?: string
  roles?: string[]
}) {
  return apiPost<UserAccount>('/users/', payload)
}

export function deleteUserManagement(userId: number) {
  return apiDelete<{ detail: string }>(`/users/${userId}/`)
}

export function updateUserManagement(userId: number, payload: Partial<UserAccount>) {
  return apiPatch<UserAccount>(`/users/${userId}/`, payload)
}
