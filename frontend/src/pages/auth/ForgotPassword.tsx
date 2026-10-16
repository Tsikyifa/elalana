import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle,
  EnvelopeSimple,
  Eye,
  EyeSlash,
  Lock,
  ShieldCheck,
  SpinnerGap,
  X,
} from '@phosphor-icons/react'
import {
  confirmPasswordReset,
  requestPasswordReset,
  verifyPasswordResetCode,
} from '../../api/auth.api'
import { buildHash } from '../../routes/hashRoute'

type ForgotPasswordProps = {
  onNavigateLogin?: () => void
}

export function ForgotPassword({ onNavigateLogin }: ForgotPasswordProps) {
  // Steps: 'request' -> 'verify' -> 'reset' -> 'success'
  const [step, setStep] = useState<'request' | 'verify' | 'reset' | 'success'>('request')

  // Form states
  const [email, setEmail] = useState('')
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', ''])
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // Status states
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [maskedEmail, setMaskedEmail] = useState<string | null>(null)

  const digitInputsRef = useRef<(HTMLInputElement | null)[]>([])

  // Focus premier carré quand on arrive à l'étape 'verify'
  useEffect(() => {
    if (step === 'verify') {
      const timer = setTimeout(() => {
        digitInputsRef.current[0]?.focus()
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [step])

  const goToLogin = () => {
    if (onNavigateLogin) {
      onNavigateLogin()
    } else {
      window.location.hash = buildHash({ page: 'login', tab: null })
    }
  }

  const passwordsMatch = Boolean(confirmPassword) && newPassword === confirmPassword
  const passwordsMismatch = Boolean(confirmPassword) && newPassword !== confirmPassword

  // Gestion de la saisie dans un carré
  const handleDigitChange = (index: number, value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (!cleaned) {
      setDigits((prev) => {
        const next = [...prev]
        next[index] = ''
        return next
      })
      return
    }

    const lastChar = cleaned.slice(-1)
    setDigits((prev) => {
      const next = [...prev]
      next[index] = lastChar
      return next
    })

    // Passer au carré suivant
    if (index < 5) {
      digitInputsRef.current[index + 1]?.focus()
    }
  }

  // Gestion du retour arrière (Backspace)
  const handleDigitKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      digitInputsRef.current[index - 1]?.focus()
    }
  }

  // Gestion du collage (Paste) d'un code à 6 chiffres
  const handleDigitPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted) return

    const newDigits = ['', '', '', '', '', '']
    for (let i = 0; i < pasted.length; i++) {
      newDigits[i] = pasted[i]
    }
    setDigits(newDigits)

    const nextIndex = Math.min(pasted.length, 5)
    digitInputsRef.current[nextIndex]?.focus()
  }

  // ÉTAPE 1 : Demande du code par email
  const handleRequestCode = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setError('Veuillez renseigner votre adresse email ou votre identifiant.')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      const res = await requestPasswordReset({ email: trimmed })
      setMaskedEmail(res.masked_email || trimmed)
      setDigits(['', '', '', '', '', ''])
      setStep('verify')
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Impossible de traiter la demande.'
      setError(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  // ÉTAPE 2 : Vérification du code saisi dans les carrés
  const handleVerifyCode = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const code = digits.join('')
    if (code.length !== 6) {
      setError('Veuillez saisir les 6 chiffres du code de vérification.')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      await verifyPasswordResetCode({
        email: email.trim(),
        code,
      })
      // Code vérifié avec succès -> Affichage de la page de réinitialisation
      setStep('reset')
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Code de vérification invalide ou expiré.'
      setError(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  // ÉTAPE 3 : Enregistrement du nouveau mot de passe
  const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const code = digits.join('')
    const trimmedPass = newPassword.trim()

    if (!trimmedPass || trimmedPass.length < 4) {
      setError('Le nouveau mot de passe doit comporter au moins 4 caractères.')
      return
    }

    if (trimmedPass !== confirmPassword.trim()) {
      setError('Les deux mots de passe ne correspondent pas.')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      await confirmPasswordReset({
        email: email.trim(),
        code,
        new_password: trimmedPass,
      })
      setStep('success')
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Impossible de réinitialiser le mot de passe.'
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
          <div className="auth-panel__inner" style={{ width: 'min(100%, 440px)', padding: '16px 0' }}>
            <div className="auth-panel__brand" style={{ marginBottom: 16 }}>
              <img src="/logomtp.png" alt="Logo MTP" style={{ width: 84 }} />
            </div>

            <div className="auth-header-group" style={{ marginBottom: 20 }}>
              <h1 className="auth-title" style={{ fontSize: '1.9rem', marginBottom: 4 }}>
                {step === 'request' && 'Mot de passe oublié'}
                {step === 'verify' && 'Vérification du code'}
                {step === 'reset' && 'Nouveau mot de passe'}
                {step === 'success' && 'Mot de passe modifié'}
              </h1>
              <p className="auth-subtitle">
                {step === 'request' && 'Recevez un code de validation à 6 chiffres'}
                {step === 'verify' && 'Saisissez le code directement dans les carrés ci-dessous'}
                {step === 'reset' && 'Définissez votre nouveau mot de passe sécurisé'}
                {step === 'success' && 'Votre compte a été mis à jour avec succès'}
              </p>
            </div>

            {/* ÉTAPE 4 : CONFIRMATION SUCCÈS */}
            {step === 'success' && (
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: 16,
                  padding: '30px 24px',
                  textAlign: 'center',
                  display: 'grid',
                  gap: 16,
                  color: 'var(--text)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                }}
              >
                <div style={{ color: '#10b981', display: 'flex', justifyContent: 'center' }}>
                  <CheckCircle size={56} weight="fill" />
                </div>
                <div>
                  <strong style={{ fontSize: '1.2rem', display: 'block', marginBottom: 8, color: '#10b981' }}>
                    Mot de passe réinitialisé !
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-2)', lineHeight: 1.55 }}>
                    Votre mot de passe a été modifié avec succès. Vous pouvez maintenant vous connecter avec vos nouveaux identifiants.
                  </p>
                </div>
                <div style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="auth-submit-pill auth-submit-pill--no-hover"
                    onClick={goToLogin}
                    style={{ width: '100%' }}
                  >
                    Se connecter maintenant
                  </button>
                </div>
              </div>
            )}

            {/* ÉTAPE 1 : DEMANDE D'ENVOI DU CODE */}
            {step === 'request' && (
              <form className="auth-form" onSubmit={handleRequestCode} style={{ gap: 16 }}>
                {error && (
                  <div className="auth-error" role="alert">
                    {error}
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 14px',
                    background: 'rgba(59, 130, 246, 0.08)',
                    border: '1px solid rgba(59, 130, 246, 0.22)',
                    borderRadius: 12,
                  }}
                >
                  <ShieldCheck size={20} weight="bold" color="#60a5fa" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-2, #94a3b8)', lineHeight: 1.4 }}>
                    Entrez votre adresse email enregistrée. Un code à 6 chiffres vous sera envoyé par email.
                  </span>
                </div>

                <div className="auth-field-wrapper">
                  <label htmlFor="reset-email" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 6 }}>
                    Adresse email ou identifiant <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <div className="auth-input-pill" style={{ height: 48 }}>
                    <span className="auth-input-icon">
                      <EnvelopeSimple size={18} weight="bold" />
                    </span>
                    <input
                      id="reset-email"
                      name="email"
                      type="text"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ex: contact@domaine.mg ou identifiant"
                      autoComplete="email"
                      autoFocus
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="auth-submit-pill auth-submit-pill--no-hover"
                  disabled={isSubmitting}
                  style={{
                    marginTop: 6,
                    height: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    fontWeight: 700,
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <SpinnerGap size={20} className="spin" />
                      <span>Envoi du code...</span>
                    </>
                  ) : (
                    <>
                      <span>Envoyer le code de vérification</span>
                      <ArrowRight size={18} weight="bold" />
                    </>
                  )}
                </button>

                <div style={{ textAlign: 'center', marginTop: 12, fontSize: '0.9rem' }}>
                  <a
                    href="#/login"
                    onClick={(e) => {
                      e.preventDefault()
                      goToLogin()
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      color: 'var(--muted)',
                      textDecoration: 'none',
                      fontWeight: 600,
                    }}
                  >
                    <ArrowLeft size={15} />
                    Retour à la connexion
                  </a>
                </div>
              </form>
            )}

            {/* ÉTAPE 2 : SAISIE DIRECTE DU CODE DANS LES 6 CARRÉS */}
            {step === 'verify' && (
              <form className="auth-form" onSubmit={handleVerifyCode} style={{ gap: 16 }}>
                {error && (
                  <div className="auth-error" role="alert">
                    {error}
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '10px 14px',
                    background: 'rgba(16, 185, 129, 0.08)',
                    border: '1px solid rgba(16, 185, 129, 0.25)',
                    borderRadius: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <EnvelopeSimple size={18} weight="fill" color="#10b981" />
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-2, #94a3b8)' }}>
                      Code envoyé à <strong>{maskedEmail || email}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('request')
                      setError('')
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--primary-strong)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    Modifier
                  </button>
                </div>

                <div className="auth-field-wrapper" style={{ alignItems: 'center' }}>
                  <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--muted)' }}>
                      Code à 6 chiffres
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Valable 15 min</span>
                  </div>

                  {/* Saisie directe dans les 6 carrés uniquement */}
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 10, width: '100%', maxWidth: 360, margin: '8px auto 14px' }}>
                    {[0, 1, 2, 3, 4, 5].map((index) => {
                      const isFilled = Boolean(digits[index])
                      return (
                        <input
                          key={index}
                          ref={(el) => {
                            digitInputsRef.current[index] = el
                          }}
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={1}
                          value={digits[index]}
                          onChange={(e) => handleDigitChange(index, e.target.value)}
                          onKeyDown={(e) => handleDigitKeyDown(index, e)}
                          onPaste={index === 0 ? handleDigitPaste : undefined}
                          style={{
                            width: 48,
                            height: 58,
                            textAlign: 'center',
                            fontSize: '1.75rem',
                            fontWeight: 800,
                            borderRadius: 12,
                            border: `2px solid ${isFilled ? 'var(--primary, #3b82f6)' : 'var(--border)'}`,
                            background: isFilled ? 'var(--panel)' : 'var(--panel-soft)',
                            color: 'var(--text-strong, #ffffff)',
                            outline: 'none',
                            transition: 'all 0.15s ease',
                            boxShadow: isFilled ? '0 0 0 2px rgba(59, 130, 246, 0.25)' : 'none',
                          }}
                        />
                      )
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="auth-submit-pill auth-submit-pill--no-hover"
                  disabled={isSubmitting || digits.join('').length !== 6}
                  style={{
                    marginTop: 6,
                    height: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    fontWeight: 700,
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <SpinnerGap size={20} className="spin" />
                      <span>Vérification du code...</span>
                    </>
                  ) : (
                    <>
                      <Check size={18} weight="bold" />
                      <span>Confirmer le code</span>
                    </>
                  )}
                </button>

                <div style={{ textAlign: 'center', marginTop: 10 }}>
                  <a
                    href="#/login"
                    onClick={(e) => {
                      e.preventDefault()
                      goToLogin()
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      color: 'var(--muted)',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                    }}
                  >
                    <ArrowLeft size={15} />
                    Annuler et retourner à la connexion
                  </a>
                </div>
              </form>
            )}

            {/* ÉTAPE 3 : RÉINITIALISATION DU MOT DE PASSE (S'affiche seulement après confirmation du code) */}
            {step === 'reset' && (
              <form className="auth-form" onSubmit={handleResetPassword} style={{ gap: 16 }}>
                {error && (
                  <div className="auth-error" role="alert">
                    {error}
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 14px',
                    background: 'rgba(16, 185, 129, 0.08)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: 12,
                  }}
                >
                  <CheckCircle size={20} weight="fill" color="#10b981" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '0.84rem', color: '#10b981', fontWeight: 600 }}>
                    Code validé ! Vous pouvez maintenant choisir votre nouveau mot de passe.
                  </span>
                </div>

                {/* Mot de passe et Confirmation */}
                <div className="auth-field-wrapper">
                  <label htmlFor="reset-new-password" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 6 }}>
                    Nouveau mot de passe <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <div className="auth-input-pill" style={{ height: 46 }}>
                    <span className="auth-input-icon">
                      <Lock size={17} weight="bold" />
                    </span>
                    <input
                      id="reset-new-password"
                      name="new_password"
                      type={showPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Min. 4 caractères"
                      autoComplete="new-password"
                      autoFocus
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
                    <label htmlFor="reset-confirm-password" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted)' }}>
                      Confirmer le nouveau mot de passe <span style={{ color: '#ef4444' }}>*</span>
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
                      borderColor: passwordsMatch ? '#10b981' : passwordsMismatch ? '#ef4444' : undefined,
                    }}
                  >
                    <span className="auth-input-icon">
                      <Lock size={17} weight="bold" />
                    </span>
                    <input
                      id="reset-confirm-password"
                      name="confirm_password"
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Répétez le nouveau mot de passe"
                      autoComplete="new-password"
                      required
                    />
                  </div>
                </div>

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
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <SpinnerGap size={20} className="spin" />
                      <span>Enregistrement...</span>
                    </>
                  ) : (
                    <>
                      <Check size={19} weight="bold" />
                      <span>Enregistrer le nouveau mot de passe</span>
                    </>
                  )}
                </button>

                <div style={{ textAlign: 'center', marginTop: 10, fontSize: '0.9rem' }}>
                  <a
                    href="#/login"
                    onClick={(e) => {
                      e.preventDefault()
                      goToLogin()
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      color: 'var(--muted)',
                      textDecoration: 'none',
                      fontWeight: 600,
                    }}
                  >
                    <ArrowLeft size={15} />
                    Annuler et retourner à la connexion
                  </a>
                </div>
              </form>
            )}

            <div className="auth-panel__footer" style={{ marginTop: 22 }}>
              <span>Ministère des Travaux Publics • République de Madagascar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
