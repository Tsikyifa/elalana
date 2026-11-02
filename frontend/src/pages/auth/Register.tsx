import { useState } from 'react'
import {
  CaretDown,
  Check,
  CheckCircle,
  EnvelopeSimple,
  Eye,
  EyeSlash,
  IdentificationCard,
  Info,
  Lock,
  Phone,
  ShieldCheck,
  SpinnerGap,
  User,
  UserGear,
  UserPlus,
  X,
} from '@phosphor-icons/react'
import { register } from '../../api/auth.api'
import { buildHash } from '../../routes/hashRoute'

type RegisterProps = {
  onNavigateLogin?: () => void
}

export function Register({ onNavigateLogin }: RegisterProps) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [role, setRole] = useState('visiteur')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const goToLogin = () => {
    if (onNavigateLogin) {
      onNavigateLogin()
    } else {
      window.location.hash = buildHash({ page: 'login', tab: null })
    }
  }

  const passwordsMatch =
    Boolean(confirmPassword) && password === confirmPassword
  const passwordsMismatch =
    Boolean(confirmPassword) && password !== confirmPassword

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedUsername = username.trim()
    const trimmedEmail = email.trim()
    const trimmedPassword = password.trim()
    const trimmedPhoneNumber = phoneNumber.trim()

    if (!trimmedUsername) {
      setError("Veuillez saisir un nom d'utilisateur.")
      return
    }

    if (!trimmedPhoneNumber) {
      setError("Veuillez saisir votre numéro de téléphone.")
      return
    }

    // Validation basique du format du numéro (doit commencer par + et avoir 10-15 chiffres)
    const phoneRegex = /^\+[0-9]{10,15}$/
    if (!phoneRegex.test(trimmedPhoneNumber)) {
      setError("Le numéro de téléphone doit être au format international (ex: +26134000000).")
      return
    }

    if (!trimmedPassword || trimmedPassword.length < 4) {
      setError('Le mot de passe doit contenir au moins 4 caractères.')
      return
    }

    if (trimmedPassword !== confirmPassword.trim()) {
      setError('Les mots de passe ne correspondent pas.')
      return
    }

    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      const response = await register({
        username: trimmedUsername,
        email: trimmedEmail || undefined,
        first_name: firstName.trim() || undefined,
        last_name: lastName.trim() || undefined,
        phone_number: trimmedPhoneNumber,
        role,
        password: trimmedPassword,
      })

      setSuccessMessage(
        response.message ||
          "Votre compte a bien été créé ! Il sera activé dès validation par l'administrateur.",
      )
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Impossible d'effectuer l'inscription."
      setError(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-page">
        {/* Volet visuel gauche */}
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

        {/* Volet formulaire droit */}
        <div className="auth-panel auth-panel--register">
          <div className="auth-panel__inner" style={{ width: 'min(100%, 460px)', padding: '12px 0' }}>
            <div className="auth-panel__brand" style={{ marginBottom: 16 }}>
              <img src="/logomtp.png" alt="Logo MTP" style={{ width: 84 }} />
            </div>

            <div className="auth-header-group" style={{ marginBottom: 16 }}>
              <h1 className="auth-title" style={{ fontSize: '1.9rem', marginBottom: 4 }}>Inscription</h1>
              <p className="auth-subtitle">Créer un compte sur le portail e-Lalana</p>
            </div>

            {/* Note d'information admin */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 13px',
                background: 'rgba(59, 130, 246, 0.08)',
                border: '1px solid rgba(59, 130, 246, 0.22)',
                borderRadius: 12,
                marginBottom: 16,
              }}
            >
              <Info size={17} weight="bold" color="#60a5fa" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-2, #94a3b8)', lineHeight: 1.35 }}>
                Après inscription, votre compte sera soumis à la validation d'un administrateur avant activation.
              </span>
            </div>

            {successMessage ? (
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: 16,
                  padding: '28px 24px',
                  textAlign: 'center',
                  display: 'grid',
                  gap: 16,
                  color: 'var(--text)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                }}
              >
                <div style={{ color: '#10b981', display: 'flex', justifyContent: 'center' }}>
                  <CheckCircle size={52} weight="fill" />
                </div>
                <div>
                  <strong style={{ fontSize: '1.15rem', display: 'block', marginBottom: 8, color: '#10b981' }}>
                    Demande transmise avec succès !
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-2)', lineHeight: 1.55 }}>
                    {successMessage}
                  </p>
                </div>
                <div style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="auth-submit-pill auth-submit-pill--no-hover"
                    onClick={goToLogin}
                    style={{ width: '100%' }}
                  >
                    Retour à la connexion
                  </button>
                </div>
              </div>
            ) : (
              <form className="auth-form" onSubmit={handleSubmit} style={{ gap: 14 }}>
                {error && (
                  <div className="auth-error" role="alert" style={{ marginBottom: 2 }}>
                    {error}
                  </div>
                )}

                {/* Prénom & Nom côte à côte (1 col sur mobile) */}
                <div className="auth-grid-2col">
                  <div className="auth-field-wrapper">
                    <label
                      htmlFor="reg-firstname"
                      style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 6 }}
                    >
                      Prénom
                    </label>
                    <div className="auth-input-pill" style={{ height: 46 }}>
                      <span className="auth-input-icon">
                        <User size={17} weight="bold" />
                      </span>
                      <input
                        id="reg-firstname"
                        name="first_name"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Ex: Jean"
                      />
                    </div>
                  </div>

                  <div className="auth-field-wrapper">
                    <label
                      htmlFor="reg-lastname"
                      style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 6 }}
                    >
                      Nom
                    </label>
                    <div className="auth-input-pill" style={{ height: 46 }}>
                      <span className="auth-input-icon">
                        <IdentificationCard size={17} weight="bold" />
                      </span>
                      <input
                        id="reg-lastname"
                        name="last_name"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Ex: RAKOTO"
                      />
                    </div>
                  </div>
                </div>

                {/* Identifiant & Email (1 col sur mobile) */}
                <div className="auth-grid-2col">
                  <div className="auth-field-wrapper">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <label
                        htmlFor="reg-username"
                        style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}
                      >
                        Identifiant <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                    </div>
                    <div className="auth-input-pill" style={{ height: 46 }}>
                      <span className="auth-input-icon">
                        <User size={17} weight="bold" />
                      </span>
                      <input
                        id="reg-username"
                        name="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Ex: rakotojean"
                        autoComplete="username"
                        autoCapitalize="none"
                        autoCorrect="off"
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field-wrapper">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <label
                        htmlFor="reg-email"
                        style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}
                      >
                        Email
                      </label>
                    </div>
                    <div className="auth-input-pill" style={{ height: 46 }}>
                      <span className="auth-input-icon">
                        <EnvelopeSimple size={17} weight="bold" />
                      </span>
                      <input
                        id="reg-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="contact@domaine.mg"
                        autoComplete="email"
                      />
                    </div>
                  </div>
                </div>

                {/* Numéro de téléphone */}
                <div className="auth-field-wrapper">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <label
                      htmlFor="reg-phone"
                      style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}
                    >
                      Numéro de téléphone <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <span style={{ fontSize: '0.72rem', color: '#60a5fa', fontWeight: 600 }}>
                      Pour recevoir les SMS
                    </span>
                  </div>
                  <div className="auth-input-pill" style={{ height: 46 }}>
                    <span className="auth-input-icon">
                      <Phone size={17} weight="bold" />
                    </span>
                    <input
                      id="reg-phone"
                      name="phone_number"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+26134000000"
                      autoComplete="tel"
                      required
                    />
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 4 }}>
                    Format international : +26134000000
                  </div>
                </div>

                {/* Rôle souhaité */}
                <div className="auth-field-wrapper">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <label
                      htmlFor="reg-role"
                      style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}
                    >
                      Rôle souhaité <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <span style={{ fontSize: '0.72rem', color: '#f59e0b', fontWeight: 600 }}>
                      Validation admin
                    </span>
                  </div>
                  <div className="auth-input-pill" style={{ height: 46, position: 'relative' }}>
                    <span className="auth-input-icon">
                      <UserGear size={18} weight="bold" />
                    </span>
                    <select
                      id="reg-role"
                      name="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: 'var(--text-strong, #f8fafc)',
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        appearance: 'none',
                        WebkitAppearance: 'none',
                        paddingRight: 24,
                      }}
                    >
                      <option value="visiteur" style={{ background: '#1e293b', color: '#f8fafc' }}>
                        Visiteur / Observateur
                      </option>
                      <option value="chef_de_projet" style={{ background: '#1e293b', color: '#f8fafc' }}>
                        Chef de projet (Gestion des chantiers)
                      </option>
                      <option value="drtp" style={{ background: '#1e293b', color: '#f8fafc' }}>
                        DRTP (Direction Régionale des Travaux Publics)
                      </option>
                    </select>
                    <span
                      style={{
                        position: 'absolute',
                        right: 14,
                        pointerEvents: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        color: 'var(--muted)',
                      }}
                    >
                      <CaretDown size={14} weight="bold" />
                    </span>
                  </div>
                </div>

                {/* Mot de passe & Confirmer le mot de passe (1 col sur mobile) */}
                <div className="auth-grid-2col">
                  <div className="auth-field-wrapper">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <label
                        htmlFor="reg-password"
                        style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}
                      >
                        Mot de passe <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                    </div>
                    <div className="auth-input-pill" style={{ height: 46 }}>
                      <span className="auth-input-icon">
                        <Lock size={17} weight="bold" />
                      </span>
                      <input
                        id="reg-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min. 4 car."
                        autoComplete="new-password"
                        required
                      />
                      <button
                        type="button"
                        tabIndex={-1}
                        className="auth-password-toggle"
                        onClick={() => setShowPassword((prev) => !prev)}
                        title={showPassword ? 'Masquer' : 'Afficher'}
                        aria-label={showPassword ? 'Masquer' : 'Afficher'}
                      >
                        {showPassword ? <EyeSlash size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className="auth-field-wrapper">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <label
                        htmlFor="reg-confirm-password"
                        style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)' }}
                      >
                        Confirmation <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      {passwordsMatch && (
                        <span style={{ fontSize: '0.72rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: 3, fontWeight: 700 }}>
                          <Check size={12} weight="bold" /> Identique
                        </span>
                      )}
                      {passwordsMismatch && (
                        <span style={{ fontSize: '0.72rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: 3, fontWeight: 700 }}>
                          <X size={12} weight="bold" /> Différent
                        </span>
                      )}
                    </div>
                    <div
                      className="auth-input-pill"
                      style={{
                        height: 46,
                        borderColor: passwordsMatch
                          ? '#10b981'
                          : passwordsMismatch
                          ? '#ef4444'
                          : undefined,
                      }}
                    >
                      <span className="auth-input-icon">
                        <Lock size={17} weight="bold" />
                      </span>
                      <input
                        id="reg-confirm-password"
                        name="confirm_password"
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Comfirmer votre mots de passe"
                        autoComplete="new-password"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Bouton de soumission (statique sans effet hover) */}
                <button
                  type="submit"
                  className="auth-submit-pill auth-submit-pill--no-hover"
                  disabled={isSubmitting}
                  style={{
                    marginTop: 8,
                    height: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    fontWeight: 700,
                    letterSpacing: '0.01em',
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <SpinnerGap size={20} className="spin" />
                      <span>Envoi de la demande...</span>
                    </>
                  ) : (
                    <>
                      <UserPlus size={19} weight="bold" />
                      <span>Créer mon compte</span>
                    </>
                  )}
                </button>

                {/* Lien connexion */}
                <div style={{ textAlign: 'center', marginTop: 10, fontSize: '0.9rem', color: 'var(--muted)' }}>
                  Déjà un compte ?{' '}
                  <a
                    href="#/login"
                    onClick={(e) => {
                      e.preventDefault()
                      goToLogin()
                    }}
                    style={{ color: 'var(--primary-strong)', fontWeight: 700, textDecoration: 'none' }}
                  >
                    Se connecter
                  </a>
                </div>
              </form>
            )}

            <div className="auth-panel__footer" style={{ marginTop: 20 }}>
              <span>Ministère des Travaux Publics • République de Madagascar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

