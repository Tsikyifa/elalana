import { useState } from 'react'
import { Eye, EyeSlash, Lock, SpinnerGap, User } from '@phosphor-icons/react'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api'

type LoginProps = {
  onLogin?: () => void | Promise<void>
  onNavigateRegister?: () => void
  onNavigateForgotPassword?: () => void
}

export function Login({ onLogin, onNavigateRegister, onNavigateForgotPassword }: LoginProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedUsername = username.trim()
    const trimmedPassword = password.trim()

    if (!trimmedUsername || !trimmedPassword) {
      setError('Veuillez saisir votre identifiant ou email et votre mot de passe.')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      // 1. Faire le POST /auth/login/ EN PREMIER
      const response = await fetch(`${API_BASE_URL}/auth/login/`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
        body: JSON.stringify({
          username: trimmedUsername,
          password: trimmedPassword,
        }),
      })

      if (!response.ok) {
        let msg =
          response.status === 429
            ? 'Trop de tentatives de connexion. Veuillez patienter avant de réessayer.'
            : 'Identifiant, adresse email ou mot de passe incorrect.'
        try {
          const data = await response.json()
          const rawMsg = data?.detail || data?.non_field_errors?.[0]
          if (typeof rawMsg === 'string' && rawMsg.trim()) {
            const normalized = rawMsg.trim()
            if (normalized === 'Unable to log in with provided credentials.') {
              msg = 'Identifiant, adresse email ou mot de passe incorrect.'
            } else {
              msg = normalized
            }
          }
        } catch {
          // ignore parsing error
        }
        throw new Error(msg)
      }

      // 2. Attendre que les cookies soient bien posés côté navigateur
      //    (le backend a répondu Set-Cookie, on laisse une micro-tâche)
      await new Promise((resolve) => setTimeout(resolve, 50))

      // 3. Appeler onLogin APRÈS le POST et APRÈS que les cookies soient posés
      await onLogin?.()
    } catch (submitError) {
      const message =
        submitError instanceof Error ? submitError.message : 'Connexion impossible'
      setError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-page">
        <div className="auth-visual">
          <div className="auth-visual__overlay" />
          <div className="auth-visual__content">
            <div className="auth-visual__brand">
              <img src="/republiquemdg.png" alt="République de Madagascar" />
            </div>
            <p className="auth-visual__motto">
              « Bâtir les infrastructures de demain pour le développement de Madagascar »
            </p>
          </div>
        </div>

        <div className="auth-panel">
          <div className="auth-panel__inner">
            <div className="auth-panel__brand">
              <img src="/logomtp.png" alt="Logo MTP" />
            </div>

            <div className="auth-header-group">
              <h1 className="auth-title">Connexion</h1>
              <p className="auth-subtitle">Identifiant ou email</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              {error && (
                <div className="auth-error auth-error--plain" role="alert">
                  {error}
                </div>
              )}

              <div className="auth-field-wrapper">
                <div className="auth-input-pill">
                  <span className="auth-input-icon">
                    <User size={19} weight="bold" />
                  </span>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="Identifiant ou email"
                    autoComplete="username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    required
                  />
                </div>
              </div>

              <div className="auth-field-wrapper">
                <div className="auth-input-pill">
                  <span className="auth-input-icon">
                    <Lock size={19} weight="bold" />
                  </span>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Mot de passe"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    className="auth-password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    title={
                      showPassword
                        ? 'Masquer le mot de passe'
                        : 'Afficher le mot de passe'
                    }
                    aria-label={
                      showPassword
                        ? 'Masquer le mot de passe'
                        : 'Afficher le mot de passe'
                    }
                  >
                    {showPassword ? <EyeSlash size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                <div className="auth-forgot-row">
                  <a
                    href="#/forgot-password"
                    onClick={(event) => {
                      event.preventDefault()
                      if (onNavigateForgotPassword) {
                        onNavigateForgotPassword()
                      } else {
                        window.location.hash = '#/forgot-password'
                      }
                    }}
                    className="auth-forgot-link"
                  >
                    Mot de passe oublié ?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-pill"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <SpinnerGap size={20} className="spin" />
                    <span>Connexion...</span>
                  </>
                ) : (
                  <span>Se connecter</span>
                )}
              </button>

              <div style={{ textAlign: 'center', marginTop: 16, fontSize: '0.9rem', color: 'var(--muted)' }}>
                Pas encore de compte ?{' '}
                <a
                  href="#/register"
                  onClick={(event) => {
                    event.preventDefault()
                    if (onNavigateRegister) {
                      onNavigateRegister()
                    } else {
                      window.location.hash = '#/register'
                    }
                  }}
                  style={{ color: 'var(--primary-strong)', fontWeight: 700, textDecoration: 'none' }}
                >
                  S'inscrire
                </a>
              </div>
            </form>

            <div className="auth-panel__footer">
              <span>Ministère des Travaux Publics • République de Madagascar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
