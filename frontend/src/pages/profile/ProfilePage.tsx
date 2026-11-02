import { useEffect, useMemo, useRef, useState } from 'react'
import { Camera, CheckCircle, EnvelopeSimple, LockKey, PencilSimple, Phone, UserCircle, WarningCircle, X } from '@phosphor-icons/react'
import { fetchCurrentUser, updateUserManagement } from '../../api/users.api'
import { getMediaUrl } from '../../api/client'

type ProfileForm = {
  first_name: string
  last_name: string
  email: string
  phone_number: string
}

type PasswordForm = {
  current_password: string
  new_password: string
  confirm_password: string
}

const EMPTY_FORM: ProfileForm = {
  first_name: '',
  last_name: '',
  email: '',
  phone_number: '',
}

const EMPTY_PASSWORD_FORM: PasswordForm = {
  current_password: '',
  new_password: '',
  confirm_password: '',
}

const ROLE_LABELS: Record<string, string> = {
  admin: 'Administrateur',
  chef_de_projet: 'Chef de projet',
  drtp: 'DRTP',
  visiteur: 'Visiteur',
}

export function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const formRef = useRef<HTMLFormElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [form, setForm] = useState<ProfileForm>(EMPTY_FORM)
  const [passwordForm, setPasswordForm] = useState<PasswordForm>(EMPTY_PASSWORD_FORM)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null)
  const [passwordSaving, setPasswordSaving] = useState(false)
  const [currentUser, setCurrentUser] = useState<{
    id: number
    username: string
    email?: string
    phone_number?: string
    first_name?: string
    last_name?: string
    roles: string[]
    is_active: boolean
  } | null>(null)

  useEffect(() => {
    let cancelled = false

    const loadProfile = async () => {
      try {
        const me = await fetchCurrentUser()
        if (cancelled) return

        const nextUser = {
          ...me.user,
          phone_number: me.user.phone_number ?? '',
          first_name: me.user.first_name ?? '',
          last_name: me.user.last_name ?? '',
          email: me.user.email ?? '',
          profile_image: me.user.profile_image ?? null,
        }

        setCurrentUser(nextUser)
        setAvatarPreview(nextUser.profile_image ? getMediaUrl(nextUser.profile_image) : null)
        setForm({
          first_name: nextUser.first_name ?? '',
          last_name: nextUser.last_name ?? '',
          email: nextUser.email ?? '',
          phone_number: nextUser.phone_number ?? '',
        })
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Impossible de charger votre profil.'
          setError(message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadProfile()

    return () => {
      cancelled = true
    }
  }, [])

  const displayName = useMemo(() => {
    if (!currentUser) return 'Utilisateur'
    const fullName = `${currentUser.first_name ?? ''} ${currentUser.last_name ?? ''}`.trim()
    return fullName || currentUser.username
  }, [currentUser])

  const userRoles = useMemo(() => {
    if (!currentUser) return []
    return currentUser.roles
      .map((role) => ROLE_LABELS[role] ?? role)
      .filter(Boolean)
  }, [currentUser])

  const handleChange = (field: keyof ProfileForm, value: string) => {
    setError(null)
    setSuccess(null)
    setForm((previous) => ({ ...previous, [field]: value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!currentUser) return

    setSaving(true)
    setError(null)
    setSuccess(null)

    try {
      const payload: Record<string, string> = {
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        phone_number: form.phone_number,
      }

      await updateUserManagement(currentUser.id, payload)

      const refreshed = await fetchCurrentUser()
      const nextUser = {
        ...refreshed.user,
        phone_number: refreshed.user.phone_number ?? '',
        first_name: refreshed.user.first_name ?? '',
        last_name: refreshed.user.last_name ?? '',
        email: refreshed.user.email ?? '',
        profile_image: refreshed.user.profile_image ?? null,
      }

      setCurrentUser(nextUser)
      setAvatarPreview(nextUser.profile_image ? getMediaUrl(nextUser.profile_image) : null)
      setForm({
        first_name: nextUser.first_name ?? '',
        last_name: nextUser.last_name ?? '',
        email: nextUser.email ?? '',
        phone_number: nextUser.phone_number ?? '',
      })
      setIsEditing(false)
      setSuccess('Votre profil a bien été mis à jour.')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Une erreur est survenue lors de la sauvegarde.'
      setError(message)
    } finally {
      setSaving(false)
    }
  }

  const handlePasswordChange = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!currentUser) return

    setPasswordSaving(true)
    setPasswordError(null)
    setPasswordSuccess(null)

    try {
      if (passwordForm.new_password !== passwordForm.confirm_password) {
        throw new Error('Le nouveau mot de passe et la confirmation ne correspondent pas.')
      }

      if (passwordForm.new_password.length < 8) {
        throw new Error('Le nouveau mot de passe doit contenir au moins 8 caractères.')
      }

      const payload: Record<string, string> = {
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        phone_number: form.phone_number,
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password,
      }

      await updateUserManagement(currentUser.id, payload)

      setPasswordSuccess('Votre mot de passe a bien été modifié.')
      setPasswordForm(EMPTY_PASSWORD_FORM)
      setShowPasswordModal(false)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Une erreur est survenue lors de la modification du mot de passe.'
      setPasswordError(message)
    } finally {
      setPasswordSaving(false)
    }
  }

  const accountStatus = currentUser?.is_active ? 'Compte actif' : 'Compte désactivé'

  const handleEditToggle = () => {
    if (isEditing) {
      formRef.current?.requestSubmit()
      return
    }

    setIsEditing(true)
  }

  const handleAvatarUpload = async (file: File | null) => {
    if (!file || !currentUser) return

    try {
      setError(null)
      setSuccess(null)
      setSaving(true)
      const payload = {
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        phone_number: form.phone_number,
      }

      const savedUser = await updateUserManagement(currentUser.id, payload, file)
      const nextAvatar = savedUser.profile_image ? getMediaUrl(savedUser.profile_image) : URL.createObjectURL(file)
      setAvatarPreview(nextAvatar)

      const refreshed = await fetchCurrentUser()
      const nextUser = {
        ...refreshed.user,
        phone_number: refreshed.user.phone_number ?? '',
        first_name: refreshed.user.first_name ?? '',
        last_name: refreshed.user.last_name ?? '',
        email: refreshed.user.email ?? '',
        profile_image: refreshed.user.profile_image ?? null,
      }

      setCurrentUser(nextUser)
      setAvatarPreview(nextUser.profile_image ? getMediaUrl(nextUser.profile_image) : null)
      setSuccess('Votre photo de profil a été mise à jour.')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible de télécharger la photo.'
      setError(message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: 0 }}>
      <div
        style={{
          width: '100%',
          minHeight: '100vh',
          background: 'transparent',
          overflow: 'hidden',
          border: 'none',
          boxShadow: 'none',
          borderRadius: 0,
        }}
      >
        <div style={{ background: 'transparent', padding: '20px 16px 30px' }}>
          {error && (
            <div style={{ marginBottom: 16, border: '1px solid rgba(201, 77, 77, 0.28)', background: 'rgba(201, 77, 77, 0.06)', color: 'var(--danger)', borderRadius: 12, padding: '12px 14px' }}>
              {error}
            </div>
          )}

          {success && (
            <div style={{ marginBottom: 16, border: '1px solid rgba(31, 154, 98, 0.24)', background: 'rgba(31, 154, 98, 0.08)', color: 'var(--success)', borderRadius: 12, padding: '12px 14px' }}>
              {success}
            </div>
          )}

          {loading ? (
            <div style={{ padding: '18px 0', color: 'var(--muted)' }}>Chargement du profil…</div>
          ) : !currentUser ? (
            <div style={{ background: 'var(--panel)', border: '1px dashed var(--border-strong)', borderRadius: 18, padding: 24, color: 'var(--muted)' }}>
              Impossible de récupérer votre compte.
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'row', gap: 24, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                <div
                  style={{
                    borderRadius: 16,
                    background: 'transparent',
                    border: 'none',
                    minHeight: 160,
                    display: 'grid',
                    placeItems: 'center',
                    position: 'relative',
                    flex: '0 0 auto',
                  }}
                >
                  <div
                    style={{
                      width: 140,
                      height: 140,
                      borderRadius: '50%',
                      background: avatarPreview ? 'transparent' : 'var(--panel-muted)',
                      border: '3px solid var(--border)',
                      boxShadow: 'var(--shadow-sm)',
                      display: 'grid',
                      placeItems: 'center',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    {avatarPreview ? (
                      <img
                        src={avatarPreview}
                        alt="Photo de profil"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    ) : (
                      <span style={{ color: 'var(--text)', fontSize: 48, fontWeight: 700 }}>
                        {displayName.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label="Uploader une photo"
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                      position: 'absolute',
                      right: 18,
                      bottom: 18,
                      width: 42,
                      height: 42,
                      borderRadius: 999,
                      border: '1px solid var(--border)',
                      background: 'var(--panel)',
                      color: 'var(--text-2)',
                      display: 'grid',
                      placeItems: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <Camera size={18} />
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(event) => {
                      const nextFile = event.target.files?.[0] ?? null
                      if (nextFile) {
                        void handleAvatarUpload(nextFile)
                      }
                      event.target.value = ''
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gap: 12, textAlign: 'left', flex: '1 1 400px', minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                    <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.14em', fontWeight: 700 }}>
                      Profil
                    </div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '7px 12px',
                        borderRadius: 999,
                        background: currentUser?.is_active ? 'rgba(31, 154, 98, 0.1)' : 'rgba(201, 77, 77, 0.1)',
                        border: '1px solid var(--border)',
                        color: currentUser?.is_active ? 'var(--success)' : 'var(--danger)',
                        fontWeight: 700,
                        fontSize: 12,
                      }}
                    >
                      {currentUser?.is_active ? <CheckCircle size={14} /> : <WarningCircle size={14} />}
                      {accountStatus}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <h2 style={{ margin: 0, fontSize: '1.75rem', lineHeight: 1.2, color: 'var(--text)' }}>{displayName}</h2>
                    <button
                      type="button"
                      aria-label="Modifier le profil"
                      onClick={handleEditToggle}
                      disabled={saving}
                      style={{
                        ...iconButtonStyle,
                        opacity: saving ? 0.7 : 1,
                      }}
                    >
                      <PencilSimple size={18} />
                    </button>
                    <button
                      type="button"
                      aria-label="Changer le mot de passe"
                      onClick={() => setShowPasswordModal(true)}
                      disabled={saving}
                      style={{
                        ...iconButtonStyle,
                        opacity: saving ? 0.7 : 1,
                      }}
                    >
                      <LockKey size={18} />
                    </button>
                  </div>

                  <div style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 2 }}>{currentUser.username}</div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {userRoles.length > 0 ? userRoles.map((role) => (
                      <span key={role} style={{ padding: '6px 10px', borderRadius: 999, background: 'var(--panel-muted)', border: '1px solid var(--border)', color: 'var(--text-2)', fontSize: '0.74rem', fontWeight: 700 }}>
                        {role}
                      </span>
                    )) : (
                      <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>Aucun rôle associé</span>
                    )}
                  </div>

                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20, marginTop: 28 }}>
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  style={{
                    display: 'grid',
                    gap: 18,
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 16,
                    padding: '16px',
                  }}
                >
                  <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700 }}>
                    Informations du compte
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                    <label style={{ display: 'grid', gap: 8 }}>
                      <span style={{ color: 'var(--muted)', fontWeight: 700 }}>Prénom</span>
                      <input
                        value={form.first_name}
                        onChange={(event) => handleChange('first_name', event.target.value)}
                        disabled={!isEditing}
                        style={{ ...inputStyle, opacity: isEditing ? 1 : 0.8, cursor: isEditing ? 'text' : 'not-allowed' }}
                      />
                    </label>

                    <label style={{ display: 'grid', gap: 8 }}>
                      <span style={{ color: 'var(--muted)', fontWeight: 700 }}>Nom</span>
                      <input
                        value={form.last_name}
                        onChange={(event) => handleChange('last_name', event.target.value)}
                        disabled={!isEditing}
                        style={{ ...inputStyle, opacity: isEditing ? 1 : 0.8, cursor: isEditing ? 'text' : 'not-allowed' }}
                      />
                    </label>
                  </div>

                  <label style={{ display: 'grid', gap: 8 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--muted)', fontWeight: 700 }}>
                      <EnvelopeSimple size={16} /> Adresse e-mail
                    </span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) => handleChange('email', event.target.value)}
                      disabled={!isEditing}
                      style={{ ...inputStyle, opacity: isEditing ? 1 : 0.8, cursor: isEditing ? 'text' : 'not-allowed' }}
                    />
                  </label>

                  <label style={{ display: 'grid', gap: 8 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--muted)', fontWeight: 700 }}>
                      <Phone size={16} /> Numéro de téléphone
                    </span>
                    <input
                      value={form.phone_number}
                      onChange={(event) => handleChange('phone_number', event.target.value)}
                      disabled={!isEditing}
                      style={{ ...inputStyle, opacity: isEditing ? 1 : 0.8, cursor: isEditing ? 'text' : 'not-allowed' }}
                      placeholder="+261 34 000 00"
                    />
                  </label>

                  {isEditing && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditing(false)
                          setForm({
                            first_name: currentUser?.first_name ?? '',
                            last_name: currentUser?.last_name ?? '',
                            email: currentUser?.email ?? '',
                            phone_number: currentUser?.phone_number ?? '',
                          })
                          setError(null)
                          setSuccess(null)
                        }}
                        disabled={saving}
                        style={{ ...secondaryButtonStyle, minWidth: 180, flex: 1 }}
                      >
                        Annuler
                      </button>
                      <button type="submit" disabled={saving} style={{ ...primaryButtonStyle, minWidth: 180, flex: 1 }}>
                        {saving ? 'Enregistrement…' : 'Enregistrer'}
                      </button>
                    </div>
                  )}
                </form>

              </div>

              {/* Modal de changement de mot de passe */}
              {showPasswordModal && (
                <div
                  style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    padding: 16,
                  }}
                  onClick={() => setShowPasswordModal(false)}
                >
                  <div
                    style={{
                      background: 'var(--panel)',
                      borderRadius: 16,
                      padding: 24,
                      width: '100%',
                      maxWidth: 400,
                      boxShadow: 'var(--shadow-lg)',
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                      <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text)' }}>Changer le mot de passe</h3>
                      <button
                        type="button"
                        onClick={() => setShowPasswordModal(false)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: 'var(--text-2)',
                          cursor: 'pointer',
                          padding: 4,
                        }}
                      >
                        <X size={20} />
                      </button>
                    </div>

                    {passwordError && (
                      <div style={{ marginBottom: 16, border: '1px solid rgba(201, 77, 77, 0.28)', background: 'rgba(201, 77, 77, 0.06)', color: 'var(--danger)', borderRadius: 12, padding: '12px 14px' }}>
                        {passwordError}
                      </div>
                    )}

                    {passwordSuccess && (
                      <div style={{ marginBottom: 16, border: '1px solid rgba(31, 154, 98, 0.24)', background: 'rgba(31, 154, 98, 0.08)', color: 'var(--success)', borderRadius: 12, padding: '12px 14px' }}>
                        {passwordSuccess}
                      </div>
                    )}

                    <form onSubmit={handlePasswordChange} style={{ display: 'grid', gap: 16 }}>
                      <label style={{ display: 'grid', gap: 8 }}>
                        <span style={{ color: 'var(--muted)', fontWeight: 700 }}>Mot de passe actuel</span>
                        <input
                          type="password"
                          value={passwordForm.current_password}
                          onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                          style={inputStyle}
                          required
                        />
                      </label>

                      <label style={{ display: 'grid', gap: 8 }}>
                        <span style={{ color: 'var(--muted)', fontWeight: 700 }}>Nouveau mot de passe</span>
                        <input
                          type="password"
                          value={passwordForm.new_password}
                          onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                          style={inputStyle}
                          required
                          minLength={8}
                        />
                      </label>

                      <label style={{ display: 'grid', gap: 8 }}>
                        <span style={{ color: 'var(--muted)', fontWeight: 700 }}>Confirmer le nouveau mot de passe</span>
                        <input
                          type="password"
                          value={passwordForm.confirm_password}
                          onChange={(e) => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })}
                          style={inputStyle}
                          required
                          minLength={8}
                        />
                      </label>

                      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                        <button
                          type="button"
                          onClick={() => setShowPasswordModal(false)}
                          style={{ ...secondaryButtonStyle, flex: 1 }}
                        >
                          Annuler
                        </button>
                        <button
                          type="submit"
                          disabled={passwordSaving}
                          style={{ ...primaryButtonStyle, flex: 1 }}
                        >
                          {passwordSaving ? 'Modification…' : 'Modifier'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

const primaryButtonStyle: React.CSSProperties = {
  border: 'none',
  borderRadius: 12,
  padding: '11px 18px',
  background: 'var(--primary)',
  color: 'var(--on-primary)',
  fontWeight: 700,
  cursor: 'pointer',
  boxShadow: 'var(--shadow-sm)',
}

const iconButtonStyle: React.CSSProperties = {
  border: '1px solid var(--border)',
  borderRadius: 999,
  width: 40,
  height: 40,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'var(--panel-soft)',
  color: 'var(--text-2)',
  cursor: 'pointer',
}

const secondaryButtonStyle: React.CSSProperties = {
  border: '1px solid var(--border)',
  borderRadius: 12,
  padding: '11px 18px',
  background: 'var(--panel-muted)',
  color: 'var(--text-2)',
  fontWeight: 700,
  cursor: 'pointer',
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  borderRadius: 12,
  border: '1px solid var(--border)',
  background: 'var(--panel-soft)',
  color: 'var(--text)',
  padding: '11px 12px',
  fontSize: '0.96rem',
  outline: 'none',
  boxShadow: 'none',
}
