import { apiPost } from './client'

export type LoginPayload = {
  username: string
  password: string
}

export type LoginResponse = {
  token: string
  user: {
    id: number
    username: string
    email?: string
  }
}

export function login(payload: LoginPayload) {
  return apiPost<LoginResponse>('/auth/login/', payload)
}

export function logout() {
  return apiPost<{ message: string }>('/auth/logout/', {})
}

export type RegisterPayload = {
  username: string
  password: string
  email?: string
  first_name?: string
  last_name?: string
  phone_number?: string
  role?: string
}

export type RegisterResponse = {
  success: boolean
  message: string
  user: {
    id: number
    username: string
    is_active: boolean
  }
}

export function register(payload: RegisterPayload) {
  return apiPost<RegisterResponse>('/auth/register/', payload)
}

export type RequestPasswordResetPayload = {
  email: string
}

export type RequestPasswordResetResponse = {
  success: boolean
  message: string
  masked_email?: string
  debug_code?: string
}

export type ConfirmPasswordResetPayload = {
  email: string
  code: string
  new_password: string
}

export type ConfirmPasswordResetResponse = {
  success: boolean
  message: string
}

export function requestPasswordReset(payload: RequestPasswordResetPayload) {
  return apiPost<RequestPasswordResetResponse>('/auth/password-reset/request/', payload)
}

export type VerifyPasswordResetCodePayload = {
  email: string
  code: string
}

export function verifyPasswordResetCode(payload: VerifyPasswordResetCodePayload) {
  return apiPost<{ success: boolean; message: string }>('/auth/password-reset/verify/', payload)
}

export function confirmPasswordReset(payload: ConfirmPasswordResetPayload) {
  return apiPost<ConfirmPasswordResetResponse>('/auth/password-reset/confirm/', payload)
}


