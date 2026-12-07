import { apiDelete, apiGet, apiPatch, apiPost, apiPostForm } from './client'
import type {
  AnnuaireContact,
  AvancementItem,
  AxeOption,
  BacItem,
  ConventionProgrammeItem,
  DashboardStatsResponse,
  MarcheItem,
  MessageMarcheItem,
  OSItem,
  Travaux,
  TravauxGlisseItem,
} from '../types/travaux'

export type TravauxListItem = {
  id: string
  name: string
  status: string
  progress: number
}

export function fetchTravaux() {
  return apiGet<Travaux[]>('/travaux/')
}

export function fetchAnnuaire() {
  return apiGet<AnnuaireContact[]>('/travaux/annuaire/')
}

export function createAnnuaireContact(payload: Partial<AnnuaireContact>) {
  return apiPost<AnnuaireContact>('/travaux/annuaire/', payload)
}

export function updateAnnuaireContact(id: string, payload: Partial<AnnuaireContact>) {
  return apiPut<AnnuaireContact>(`/travaux/annuaire/${id}/`, payload)
}

export function deleteAnnuaireContact(id: string) {
  return apiDelete(`/travaux/annuaire/${id}/`)
}

export function fetchBacs() {
  return apiGet<BacItem[]>('/travaux/bacs/')
}

/** Axes routiers, pour le sélecteur « Axe routier ». */
export function fetchAxes(decoupage?: 'avec' | 'sans' | '') {
  const q = new URLSearchParams()
  if (decoupage) q.append('decoupage', decoupage)
  // cache-buster
  q.append('_', String(Date.now()))
  const qs = q.toString() ? `?${q.toString()}` : ''
  return apiGet<AxeOption[]>(`/travaux/axes/${qs}`)
}

export function fetchAxe(id: string | number) {
  return apiGet<AxeOption>(`/travaux/axes/${id}/`)
}

export function createBac(payload: Record<string, unknown>, image?: File | null) {
  const cleaned = Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== '' && value !== undefined && value !== null),
  )

  if (image) {
    const form = new FormData()
    for (const [key, value] of Object.entries(cleaned)) {
      form.append(key, String(value))
    }
    form.append('image', image)
    return apiPostForm<BacItem>('/travaux/bacs/', form)
  }

  return apiPost<BacItem>('/travaux/bacs/', cleaned)
}

export function updateBac(id: string | number, payload: Record<string, unknown>) {
  const cleaned = Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== '' && value !== undefined && value !== null),
  )

  return apiPatch<BacItem>(`/travaux/bacs/${id}/`, cleaned)
}

export function deleteBac(id: string | number) {
  return apiDelete(`/travaux/bacs/${id}/`)
}

// ==========================================
// TABLEAU DE BORD DÉCISIONNEL (STATS)
// ==========================================
export function fetchDashboardStats(period: 'mois' | 'trimestre' | 'annee' | 'tout' = 'annee') {
  const query = new URLSearchParams()
  query.append('periode', period)
  query.append('_', String(Date.now()))
  return apiGet<DashboardStatsResponse>(`/apitp/dashboard/stats/?${query.toString()}`)
}

// ==========================================
// MARCHÉS (PPM / SUIVI DES TRAVAUX)
// ==========================================
export function fetchMarches(params?: { q?: string; axe?: string; status_scope?: string; financement?: string }) {
  const query = new URLSearchParams()
  if (params?.q) query.append('q', params.q)
  if (params?.axe) query.append('axe', params.axe)
  if (params?.status_scope) query.append('status_scope', params.status_scope)
  if (params?.financement) query.append('financement', params.financement)

  query.append('_', String(Date.now()))
  const queryString = `?${query.toString()}`
  return apiGet<MarcheItem[]>(`/travaux/marches/${queryString}`)
}

export function fetchMarche(id: string) {
  return apiGet<MarcheItem>(`/travaux/marches/${id}/`)
}

export type MarcheCartoFeatureCollection = {
  type: 'FeatureCollection'
  features: Array<{
    type: 'Feature'
    geometry: {
      type: 'LineString'
      coordinates: [number, number][]
    }
    properties: {
      marche_id: string
      resume: string
      description?: string
      pk_debut: number
      pk_fin: number
      etape_actuelle: string
      color: string
      axe_designation: string
    }
  }>
}

/** Tronçons GeoJSON d'un marché (PK calculés en EPSG:29701 côté backend). */
export function fetchMarcheGeoJSON(id: string) {
  return apiGet<MarcheCartoFeatureCollection>(`/carto/marche/${id}/`)
}

export function createMarche(payload: Partial<MarcheItem>) {
  return apiPost<MarcheItem>('/travaux/marches/', payload)
}

export function updateMarche(id: string, payload: Partial<MarcheItem>) {
  return apiPatch<MarcheItem>(`/travaux/marches/${id}/`, payload)
}

export function deleteMarche(id: string) {
  return apiDelete(`/travaux/marches/${id}/`)
}

// ==========================================
// AVANCEMENTS & ORDRES DE SERVICE (OS)
// ==========================================
export function createAvancement(payload: Partial<AvancementItem>, file?: File | null, legend?: string, files?: File[]) {
  const cleaned = Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== '' && value !== undefined && value !== null),
  )

  const filesToUpload = files && files.length > 0 ? files : file ? [file] : []

  if (filesToUpload.length > 0) {
    const form = new FormData()
    for (const [key, value] of Object.entries(cleaned)) {
      form.append(key, String(value))
    }
    if (legend) {
      form.append('legende', legend)
      form.append('legend', legend)
    }
    for (const currentFile of filesToUpload) {
      form.append('fichier', currentFile)
      form.append('file', currentFile)
    }
    return apiPostForm<AvancementItem>('/travaux/avancements/', form)
  }

  return apiPost<AvancementItem>('/travaux/avancements/', cleaned)
}

export function updateAvancement(id: string | number, payload: Partial<AvancementItem>) {
  const cleaned = Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== '' && value !== undefined && value !== null),
  )

  return apiPatch<AvancementItem>(`/travaux/avancements/${id}/`, cleaned)
}

export function deleteAvancement(id: string | number) {
  return apiDelete(`/travaux/avancements/${id}/`)
}

export function createOS(payload: Partial<OSItem>) {
  return apiPost<OSItem>('/travaux/os/', payload)
}

// ==========================================
// DISCUSSION D'UN MARCHÉ
// ==========================================
/** Fil de discussion d'un marché, du plus ancien au plus récent.
 * `after` permet de ne récupérer que les messages créés après un instant donné.
 */
export function fetchMessages(marcheId: string, after?: string | null) {
  const query = new URLSearchParams({ marche: marcheId })
  if (after) {
    query.append('after', after)
  }
  return apiGet<MessageMarcheItem[]>(`/travaux/messages/?${query.toString()}`)
}

export function createMessage(payload: { marche: string; contenu?: string; fichier?: File | null }) {
  if (payload.fichier) {
    const formData = new FormData()
    formData.append('marche', payload.marche)
    if (payload.contenu) {
      formData.append('contenu', payload.contenu)
    }
    formData.append('fichier', payload.fichier)
    return apiPostForm<MessageMarcheItem>('/travaux/messages/', formData)
  }
  return apiPost<MessageMarcheItem>('/travaux/messages/', {
    marche: payload.marche,
    contenu: payload.contenu ?? '',
  })
}

export function deleteMessage(id: number | string) {
  return apiDelete(`/travaux/messages/${id}/`)
}

// ==========================================
// TRAVAUX GLISSÉS (REPORTS BUDGÉTAIRES)
// ==========================================
export function fetchGlissements(annee: number = 2026) {
  return apiGet<TravauxGlisseItem[]>(`/travaux/glissements/?annee=${annee}`)
}

// ==========================================
// CONVENTIONS PROGRAMMES (CP)
// ==========================================
export function fetchConventionProgramme(params?: { q?: string; region?: string; surface?: string; annee?: string | number }) {
  const query = new URLSearchParams()
  if (params?.q) query.append('q', params.q)
  if (params?.region) query.append('region', params.region)
  if (params?.surface) query.append('surface', params.surface)
  if (params?.annee) query.append('annee', String(params.annee))

  const queryString = query.toString() ? `?${query.toString()}` : ''
  return apiGet<ConventionProgrammeItem[]>(`/travaux/conventions/${queryString}`)
}

export function createConventionProgramme(payload: Partial<ConventionProgrammeItem>) {
  return apiPost<ConventionProgrammeItem>('/travaux/conventions/', payload)
}

export function updateConventionProgramme(id: string | number, payload: Partial<ConventionProgrammeItem>) {
  return apiPatch<ConventionProgrammeItem>(`/travaux/conventions/${id}/`, payload)
}

export function deleteConventionProgramme(id: string | number) {
  return apiDelete(`/travaux/conventions/${id}/`)
}

// ==========================================
// IMPORT ROUTES
// ==========================================
export function importRoutes(file: File) {
  const formData = new FormData()
  formData.append('file', file)
  return apiPostForm<{ created_axes: number; created_pk: number; errors: string[] }>('/routes/import_excel/', formData)
}

