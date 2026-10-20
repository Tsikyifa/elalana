import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { Plus, ShieldCheck, Trash, UserPlus, UsersThree, Check, CheckCircle, Clock, XCircle, Phone } from '@phosphor-icons/react'
import { createUserManagement, deleteUserManagement, fetchCurrentUser, fetchUserManagement, updateUserManagement } from '../../api/users.api'
import type { UserAccount, UserRoleOption } from '../../api/users.api'

const ACTIVE_ROLE_NAMES = ['admin', 'chef_de_projet', 'drtp', 'visiteur'] as const

const ROLE_LABELS: Record<string, string> = {
  admin: 'Admin',
  chef_de_projet: 'Chef de projet',
  drtp: 'DRTP',
  visiteur: 'Visiteur',
}

const normalizeRoleName = (roleName?: string | null) => {
  const value = (roleName ?? '').trim().toLowerCase().replace(/\s+/g, '_')
  if (!value) return null

  if (ACTIVE_ROLE_NAMES.includes(value as typeof ACTIVE_ROLE_NAMES[number])) {
    return value
  }

  const aliases: Record<string, string> = {
    superadmin: 'admin',
    administrateur: 'admin',
    administration: 'admin',
    chef_projet: 'chef_de_projet',
    project_manager: 'chef_de_projet',
    gestionnaire_de_reference: 'drtp',
    gestionnaire_reference: 'drtp',
    viewer: 'visiteur',
    visiteur_ministre: 'visiteur',
    visiteur_sg: 'visiteur',
    visiteur_dgtp: 'visiteur',
    audience_ministre: 'visiteur',
    audience_op: 'visiteur',
  }

  return aliases[value] ?? null
}

const EMPTY_FORM = {
  username: '',
  email: '',
  phone_number: '',
  password: '',
  first_name: '',
  last_name: '',
  role: 'chef_de_projet',
}

export function UserManagementPage() {
  const [users, setUsers] = useState<UserAccount[]>([])
  const [roles, setRoles] = useState<UserRoleOption[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'active'>('all')
  const [currentUserId, setCurrentUserId] = useState<number | null>(null)
  const [deletingUserId, setDeletingUserId] = useState<number | null>(null)
  const [updatingUserId, setUpdatingUserId] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth <= 768 : false)
  const latestUsersRequestRef = useRef(0)

  const loadUsers = async (signal?: AbortSignal) => {
    const requestId = ++latestUsersRequestRef.current
    setLoading(true)
    setError(null)
    try {
      const res = await fetchUserManagement(signal)
      if (requestId !== latestUsersRequestRef.current) {
        return
      }

      const normalizedUsers = res.users.map((user) => ({
        ...user,
        roles: Array.from(new Set((user.roles ?? []).map((role) => normalizeRoleName(role)).filter((role): role is string => Boolean(role)))),
      }))

      setUsers(normalizedUsers)
      setRoles(res.roles
        .map((role) => ({ ...role, name: normalizeRoleName(role.name) ?? role.name }))
        .filter((role) => role.name !== null && ACTIVE_ROLE_NAMES.includes(role.name as typeof ACTIVE_ROLE_NAMES[number])))
    } catch (err) {
      if (signal?.aborted) {
        return
      }
      const message = err instanceof Error ? err.message : 'Impossible de charger les utilisateurs.'
      setError(message)
    } finally {
      if (requestId === latestUsersRequestRef.current) {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const initialize = async () => {
      try {
        const me = await fetchCurrentUser()
        setCurrentUserId(me.user.id)
      } catch {
        setCurrentUserId(null)
      }

      await loadUsers(controller.signal)
    }

    void initialize()

    return () => {
      controller.abort()
    }
  }, [])

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const roleOptions = useMemo(
    () => [...roles].sort((a, b) => a.name.localeCompare(b.name)),
    [roles],
  )

  const filteredUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()

    return users.filter((user) => {
      const matchesSearch =
        term.length === 0 ||
        user.username.toLowerCase().includes(term) ||
        user.email?.toLowerCase().includes(term) ||
        user.first_name?.toLowerCase().includes(term) ||
        user.last_name?.toLowerCase().includes(term) ||
        user.roles.some((role) => role.toLowerCase().includes(term))

      const matchesRole = roleFilter === 'all' || user.roles.includes(roleFilter)

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'pending' && !user.is_active) ||
        (statusFilter === 'active' && user.is_active)

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [roleFilter, searchTerm, statusFilter, users])

  const stats = useMemo(() => {
    const total = users.length
    const active = users.filter((user) => user.is_active).length
    const pending = users.filter((user) => !user.is_active).length
    const withRole = users.filter((user) => user.roles.length > 0).length
    const superUsers = users.filter((user) => user.is_superuser || user.is_staff).length
    const roleCounts = new Map<string, number>()

    users.forEach((user) => {
      user.roles.forEach((role) => {
        roleCounts.set(role, (roleCounts.get(role) ?? 0) + 1)
      })
    })

    const topRole = [...roleCounts.entries()].sort((a, b) => b[1] - a[1])[0]

    return {
      total,
      active,
      pending,
      withRole,
      superUsers,
      topRole,
    }
  }, [users])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(null)

    try {
      const normalizedRole = normalizeRoleName(form.role) ?? form.role
      const createdUser = await createUserManagement({
        username: form.username,
        email: form.email || undefined,
        password: form.password,
        first_name: form.first_name || undefined,
        last_name: form.last_name || undefined,
        roles: normalizedRole ? [normalizedRole] : [],
      })

      const normalizedCreatedUser = {
        ...createdUser,
        roles: Array.from(new Set((createdUser.roles ?? []).map((role) => normalizeRoleName(role)).filter((role): role is string => Boolean(role)))),
      }

      setUsers((previousUsers) => [normalizedCreatedUser, ...previousUsers])
      setSuccess(`L’utilisateur ${form.username} a été créé avec le rôle ${ROLE_LABELS[normalizeRoleName(form.role) ?? form.role] ?? form.role}.`)
      setForm(EMPTY_FORM)
      setIsCreateModalOpen(false)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible de créer l’utilisateur.'
      setError(message)
    } finally {
      setSaving(false)
    }
  }

  const closeModal = () => {
    setIsCreateModalOpen(false)
    setError(null)
    setSuccess(null)
    setForm(EMPTY_FORM)
  }

  const handleDeleteUser = async (userId: number, username: string) => {
    if (userId === currentUserId) {
      setError('Vous ne pouvez pas supprimer votre propre compte.')
      return
    }

    const confirmed = window.confirm(`Voulez-vous vraiment supprimer l’utilisateur ${username} ?`)
    if (!confirmed) return

    setDeletingUserId(userId)
    setError(null)
    setSuccess(null)

    try {
      await deleteUserManagement(userId)
      setUsers((previousUsers) => previousUsers.filter((user) => user.id !== userId))
      setSuccess(`L’utilisateur ${username} a été supprimé.`)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible de supprimer l’utilisateur.'
      setError(message)
    } finally {
      setDeletingUserId(null)
    }
  }

  const handleToggleActive = async (userId: number, username: string, nextActive: boolean) => {
    setUpdatingUserId(userId)
    setError(null)
    setSuccess(null)

    try {
      const updated = await updateUserManagement(userId, { is_active: nextActive })
      setUsers((previousUsers) =>
        previousUsers.map((user) => (user.id === userId ? { ...user, is_active: updated.is_active } : user))
      )
      setSuccess(
        nextActive
          ? `Le compte de l'utilisateur ${username} a été validé et activé avec succès.`
          : `Le compte de l'utilisateur ${username} a été désactivé.`
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Impossible de modifier le statut du compte.'
      setError(message)
    } finally {
      setUpdatingUserId(null)
    }
  }

  return (
    <div style={{ display: 'grid', gap: 24, padding: isMobile ? 12 : 24, color: 'var(--text)' }}>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, minmax(0, 1fr))' : 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        <StatCard label="Total" value={String(stats.total)} helper="Utilisateurs" icon={<UsersThree size={18} />} tone="var(--primary)" />
        <StatCard label="Actifs" value={String(stats.active)} helper="Comptes validés" icon={<ShieldCheck size={18} />} tone="var(--success)" />
        <StatCard label="En attente" value={String(stats.pending)} helper="À valider" icon={<Clock size={18} />} tone="#d97706" />

        {isMobile && (
          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            style={{
              background: 'var(--panel)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: '16px 14px',
              color: 'var(--text-strong)',
              cursor: 'pointer',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              minHeight: 130,
            }}
          >
            <span style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1, color: 'var(--text-strong)' }}>+</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted)', textAlign: 'center' }}>Nouveau utilisateur</span>
          </button>
        )}
      </div>

      <section style={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 18, padding: isMobile ? 12 : 20, boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'auto 1fr', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <UsersThree size={18} />
            <h3 style={{ margin: 0 }}>Utilisateurs existants</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'minmax(200px, 1fr) minmax(140px, 180px) minmax(140px, 180px) auto', gap: 12, alignItems: 'center' }}>
            <div style={{ width: '100%' }}>
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Rechercher un utilisateur..."
                style={{
                  ...fieldStyle,
                  width: '100%',
                  minWidth: isMobile ? 0 : 180,
                }}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as 'all' | 'pending' | 'active')}
              style={{
                ...fieldStyle,
                width: '100%',
                minWidth: 0,
                background: 'var(--panel)',
              }}
            >
              <option value="all">Tous les statuts</option>
              <option value="pending">En attente ({stats.pending})</option>
              <option value="active">Actifs ({stats.active})</option>
            </select>

            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              style={{
                ...fieldStyle,
                width: '100%',
                minWidth: 0,
                background: 'var(--panel)',
              }}
            >
              <option value="all">Tous les rôles</option>
              {roleOptions.map((role) => (
                <option key={role.id} value={role.name}>{ROLE_LABELS[role.name] ?? role.name}</option>
              ))}
            </select>

            {!isMobile && (
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(true)}
                style={{
                  background: 'var(--primary)',
                  color: 'var(--on-primary)',
                  border: 'none',
                  borderRadius: 10,
                  padding: '10px 14px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  width: isMobile ? '100%' : 'auto',
                }}
              >
                <Plus size={16} />
                Nouveau utilisateur
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div style={{ color: 'var(--muted)', padding: '12px 0' }}>Chargement des comptes…</div>
        ) : filteredUsers.length === 0 ? (
          <div style={{ border: '1px dashed var(--border-strong)', borderRadius: 12, padding: 24, textAlign: 'center', color: 'var(--muted)', background: 'var(--panel-soft)' }}>
            Aucun utilisateur correspondant au filtre.
          </div>
        ) : isMobile ? (
          <div style={{ display: 'grid', gap: 12 }}>
            {filteredUsers.map((user) => (
              <div key={user.id} style={{ border: '1px solid var(--border)', borderRadius: 14, padding: 14, background: 'var(--panel-soft)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
                  <div>
                    <div style={{ fontWeight: 800, color: 'var(--text-strong)' }}>{user.username}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
                      {user.first_name || 'Prénom'} {user.last_name || 'Nom'}
                    </div>
                  </div>
                  {user.is_active ? (
                    <span style={{ fontSize: '0.72rem', background: 'rgba(74, 222, 128, 0.18)', color: 'var(--success)', borderRadius: 999, padding: '4px 8px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <CheckCircle size={13} weight="fill" /> Actif
                    </span>
                  ) : (
                    <span style={{ fontSize: '0.72rem', background: 'rgba(245, 158, 11, 0.15)', color: '#d97706', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: 999, padding: '4px 8px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={13} weight="bold" /> En attente
                    </span>
                  )}
                </div>

                <div style={{ display: 'grid', gap: 8 }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Email</div>
                    <div style={{ color: 'var(--text)' }}>{user.email || '—'}</div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Téléphone</div>
                    <div style={{ color: 'var(--text)' }}>{user.phone_number || '—'}</div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Rôle</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {(user.roles.length ? user.roles : ['Aucun rôle']).map((role) => {
                        const displayRole = role === 'Aucun rôle' ? 'Aucun rôle' : (ROLE_LABELS[role] ?? role)
                        return (
                          <span key={`${user.id}-${role}`} style={{ background: 'var(--accent-soft)', color: 'var(--primary-strong)', borderRadius: 999, padding: '4px 8px', fontSize: '0.72rem', fontWeight: 600 }}>
                            {displayRole}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                  {!user.is_active && (
                    <button
                      type="button"
                      onClick={() => handleToggleActive(user.id, user.username, true)}
                      disabled={updatingUserId === user.id}
                      style={{
                        flex: 1,
                        background: 'var(--primary)',
                        color: 'var(--on-primary, #fff)',
                        border: 'none',
                        borderRadius: 8,
                        padding: '9px 12px',
                        cursor: updatingUserId === user.id ? 'not-allowed' : 'pointer',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                      }}
                    >
                      <Check size={14} weight="bold" />
                      {updatingUserId === user.id ? 'Validation...' : 'Valider le compte'}
                    </button>
                  )}

                  {user.is_active && currentUserId !== user.id && (
                    <button
                      type="button"
                      onClick={() => handleToggleActive(user.id, user.username, false)}
                      disabled={updatingUserId === user.id}
                      style={{
                        flex: 1,
                        background: 'var(--panel-muted)',
                        color: 'var(--muted)',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                        padding: '9px 12px',
                        cursor: updatingUserId === user.id ? 'not-allowed' : 'pointer',
                        fontWeight: 600,
                        fontSize: '0.8rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 5,
                      }}
                    >
                      <XCircle size={14} />
                      Désactiver
                    </button>
                  )}

                  {currentUserId !== user.id && (
                    <button
                      type="button"
                      onClick={() => handleDeleteUser(user.id, user.username)}
                      disabled={deletingUserId === user.id}
                      style={{
                        background: deletingUserId === user.id ? 'rgba(248, 113, 113, 0.35)' : 'rgba(248, 113, 113, 0.12)',
                        color: 'var(--danger)',
                        border: '1px solid rgba(248, 113, 113, 0.35)',
                        borderRadius: 8,
                        padding: '9px 12px',
                        cursor: deletingUserId === user.id ? 'not-allowed' : 'pointer',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                      }}
                    >
                      <Trash size={14} />
                      {deletingUserId === user.id ? 'Supp...' : 'Supprimer'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 760 }}>
              <thead>
                <tr style={{ background: 'var(--panel-soft)', textAlign: 'left' }}>
                  <th style={tableHeaderStyle}>Utilisateur</th>
                  <th style={tableHeaderStyle}>Email</th>
                  <th style={tableHeaderStyle}>Téléphone</th>
                  <th style={tableHeaderStyle}>Rôle</th>
                  <th style={tableHeaderStyle}>Statut</th>
                  <th style={{ ...tableHeaderStyle, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} style={{ borderTop: '1px solid var(--border)' }}>
                    <td style={tableCellStyle}>
                      <div style={{ display: 'grid', gap: 4 }}>
                        <strong style={{ color: 'var(--text-strong)' }}>{user.username}</strong>
                        <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
                          {user.first_name || 'Prénom'} {user.last_name || 'Nom'}
                        </span>
                      </div>
                    </td>
                    <td style={tableCellStyle}>{user.email || '—'}</td>
                    <td style={tableCellStyle}>{user.phone_number || '—'}</td>
                    <td style={tableCellStyle}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {(user.roles.length ? user.roles : ['Aucun rôle']).map((role) => {
                          const displayRole = role === 'Aucun rôle' ? 'Aucun rôle' : (ROLE_LABELS[role] ?? role)
                          return (
                            <span key={`${user.id}-${role}`} style={{ background: 'var(--accent-soft)', color: 'var(--primary-strong)', borderRadius: 999, padding: '4px 8px', fontSize: '0.75rem', fontWeight: 600 }}>
                              {displayRole}
                            </span>
                          )
                        })}
                      </div>
                    </td>
                    <td style={tableCellStyle}>
                      {user.is_active ? (
                        <span style={{ fontSize: '0.75rem', background: 'rgba(74, 222, 128, 0.16)', color: 'var(--success, #16a34a)', border: '1px solid rgba(74, 222, 128, 0.3)', borderRadius: 999, padding: '4px 10px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          <CheckCircle size={13} weight="fill" /> Actif
                        </span>
                      ) : (
                        <span style={{ fontSize: '0.75rem', background: 'rgba(245, 158, 11, 0.15)', color: '#d97706', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: 999, padding: '4px 10px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          <Clock size={13} weight="bold" /> En attente
                        </span>
                      )}
                    </td>
                    <td style={{ ...tableCellStyle, textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8, flexWrap: 'wrap' }}>
                        {!user.is_active && (
                          <button
                            type="button"
                            onClick={() => handleToggleActive(user.id, user.username, true)}
                            disabled={updatingUserId === user.id}
                            title="Valider et activer ce compte utilisateur"
                            style={{
                              background: 'var(--primary)',
                              color: 'var(--on-primary, #fff)',
                              border: 'none',
                              borderRadius: 8,
                              padding: '7px 12px',
                              cursor: updatingUserId === user.id ? 'not-allowed' : 'pointer',
                              fontWeight: 700,
                              fontSize: '0.8rem',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                              boxShadow: 'var(--shadow-sm)',
                            }}
                          >
                            <Check size={14} weight="bold" />
                            {updatingUserId === user.id ? 'Validation...' : 'Valider'}
                          </button>
                        )}

                        {user.is_active && currentUserId !== user.id && (
                          <button
                            type="button"
                            onClick={() => handleToggleActive(user.id, user.username, false)}
                            disabled={updatingUserId === user.id}
                            title="Désactiver ce compte"
                            style={{
                              background: 'var(--panel-muted)',
                              color: 'var(--muted)',
                              border: '1px solid var(--border)',
                              borderRadius: 8,
                              padding: '7px 10px',
                              cursor: updatingUserId === user.id ? 'not-allowed' : 'pointer',
                              fontWeight: 600,
                              fontSize: '0.8rem',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 5,
                            }}
                          >
                            <XCircle size={14} />
                            Désactiver
                          </button>
                        )}

                        {currentUserId !== user.id && (
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(user.id, user.username)}
                            disabled={deletingUserId === user.id}
                            style={{
                              background: deletingUserId === user.id ? 'rgba(248, 113, 113, 0.35)' : 'rgba(248, 113, 113, 0.12)',
                              color: 'var(--danger)',
                              border: '1px solid rgba(248, 113, 113, 0.35)',
                              borderRadius: 8,
                              padding: '7px 10px',
                              cursor: deletingUserId === user.id ? 'not-allowed' : 'pointer',
                              fontWeight: 700,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                            }}
                          >
                            <Trash size={14} />
                            {deletingUserId === user.id ? 'Supp...' : 'Supprimer'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {error && (
        <div style={{ color: 'var(--danger)', background: 'rgba(248, 113, 113, 0.12)', border: '1px solid rgba(248, 113, 113, 0.28)', borderRadius: 12, padding: '10px 12px', marginTop: 8 }}>
          {error}
        </div>
      )}
      {success && (
        <div style={{ color: 'var(--success)', background: 'rgba(74, 222, 128, 0.12)', border: '1px solid rgba(74, 222, 128, 0.28)', borderRadius: 12, padding: '10px 12px', marginTop: 8 }}>
          {success}
        </div>
      )}

      {isCreateModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'var(--scrim)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, zIndex: 1000 }}>
          <div style={{ width: '100%', maxWidth: 560, background: 'var(--panel)', borderRadius: 18, padding: isMobile ? 16 : 24, boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <UserPlus size={18} />
                <h3 style={{ margin: 0 }}>Créer un utilisateur</h3>
              </div>
              <button type="button" onClick={closeModal} style={{ border: 'none', background: 'var(--panel-muted)', color: 'var(--text-strong)', borderRadius: 10, width: 34, height: 34, cursor: 'pointer', fontWeight: 700 }}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 12 }}>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span style={{ fontWeight: 600 }}>Nom d’utilisateur</span>
                  <input value={form.username} onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))} required style={fieldStyle} />
                </label>

                <label style={{ display: 'grid', gap: 6 }}>
                  <span style={{ fontWeight: 600 }}>Email</span>
                  <input type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} style={fieldStyle} />
                </label>

                <label style={{ display: 'grid', gap: 6 }}>
                  <span style={{ fontWeight: 600 }}>Téléphone <span style={{ color: '#ef4444' }}>*</span></span>
                  <input type="tel" value={form.phone_number} onChange={(e) => setForm((prev) => ({ ...prev, phone_number: e.target.value }))} placeholder="+26134000000" required style={fieldStyle} />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 12 }}>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span style={{ fontWeight: 600 }}>Prénom</span>
                  <input value={form.first_name} onChange={(e) => setForm((prev) => ({ ...prev, first_name: e.target.value }))} style={fieldStyle} />
                </label>

                <label style={{ display: 'grid', gap: 6 }}>
                  <span style={{ fontWeight: 600 }}>Nom</span>
                  <input value={form.last_name} onChange={(e) => setForm((prev) => ({ ...prev, last_name: e.target.value }))} style={fieldStyle} />
                </label>
              </div>

              <label style={{ display: 'grid', gap: 6 }}>
                <span style={{ fontWeight: 600 }}>Mot de passe</span>
                <input type="password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} required style={fieldStyle} />
              </label>

              <label style={{ display: 'grid', gap: 6 }}>
                <span style={{ fontWeight: 600 }}>Rôle</span>
                <select value={form.role} onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))} style={fieldStyle}>
                  {roleOptions.map((role) => (
                    <option key={role.id} value={role.name}>{ROLE_LABELS[role.name] ?? role.name}</option>
                  ))}
                </select>
              </label>

              {error && (
                <div style={{ color: 'var(--danger)', background: 'rgba(248, 113, 113, 0.12)', border: '1px solid rgba(248, 113, 113, 0.28)', borderRadius: 12, padding: '10px 12px' }}>{error}</div>
              )}
              {success && (
                <div style={{ color: 'var(--success)', background: 'rgba(74, 222, 128, 0.12)', border: '1px solid rgba(74, 222, 128, 0.28)', borderRadius: 12, padding: '10px 12px' }}>{success}</div>
              )}

              <div style={{ display: 'flex', justifyContent: isMobile ? 'stretch' : 'flex-end', gap: 12, marginTop: 8, flexDirection: isMobile ? 'column' : 'row' }}>
                <button type="button" onClick={closeModal} style={{ border: '1px solid var(--border)', background: 'transparent', color: 'var(--text)', borderRadius: 10, padding: '10px 14px', cursor: 'pointer', fontWeight: 600, width: isMobile ? '100%' : 'auto' }}>
                  Annuler
                </button>
                <button type="submit" disabled={saving} style={{ background: 'var(--primary)', color: 'var(--on-primary)', border: 'none', borderRadius: 10, padding: '10px 16px', cursor: saving ? 'not-allowed' : 'pointer', fontWeight: 700, width: isMobile ? '100%' : 'auto' }}>
                  {saving ? 'Création...' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

type StatCardProps = {
  label: string
  value: string
  helper: string
  icon: React.ReactNode
  tone: string
}

function StatCard({ label, value, helper, icon, tone }: StatCardProps) {
  return (
    <div style={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 16, padding: 18, boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ background: 'var(--panel-muted)', color: tone, borderRadius: 12, width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
        <span style={{ color: 'var(--muted)', fontSize: '0.8rem', fontWeight: 600 }}>{label}</span>
      </div>
      <div style={{ fontSize: '1.8rem', fontWeight: 800, lineHeight: 1.2, color: 'var(--text-strong)' }}>{value}</div>
      <div style={{ color: 'var(--muted)', fontSize: '0.82rem', marginTop: 4 }}>{helper}</div>
    </div>
  )
}

const tableHeaderStyle: CSSProperties = {
  padding: '12px 14px',
  fontSize: '0.8rem',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  color: 'var(--muted)',
  fontWeight: 700,
}

const tableCellStyle: CSSProperties = {
  padding: '14px',
  color: 'var(--text)',
  verticalAlign: 'top',
}

const fieldStyle: CSSProperties = {
  border: '1px solid var(--border)',
  borderRadius: 10,
  padding: '10px 12px',
  fontSize: '0.96rem',
  background: 'var(--panel)',
  color: 'var(--text)',
}
