import { apiDelete, apiGet, apiPatch, apiPatchForm, apiPost } from './client'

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
  profile_image?: string | null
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
    profile_image?: string | null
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

export function updateUserManagement(userId: number, payload: Partial<UserAccount>, profileImage?: File | null) {
  if (profileImage) {
    const form = new FormData()
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach((item) => form.append(key, String(item)))
        } else {
          form.append(key, String(value))
        }
      }
    })
    form.append('profile_image', profileImage)
    return apiPatchForm<UserAccount>(`/users/${userId}/`, form)
  }

  return apiPatch<UserAccount>(`/users/${userId}/`, payload)
}
