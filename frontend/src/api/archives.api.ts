import { apiGet, apiPost, apiDelete } from './client';

export interface Archive {
  id: number;
  model_name: string;
  model_id: string;
  data: Record<string, any>;
  archived_at: string;
  archived_by: number | null;
  archived_by_username?: string;
  reason: string;
  restored: boolean;
  restored_at: string | null;
  restored_by: number | null;
  restored_by_username?: string;
}

export interface ArchiveListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Archive[];
}

export const archivesApi = {
  // Liste des archives
  list: async (params?: { model?: string; page?: number }) => {
    return await apiGet<ArchiveListResponse>('/archives/', params);
  },

  // Détail d'une archive
  get: async (id: number) => {
    return await apiGet<Archive>(`/archives/${id}/`);
  },

  // Restaurer une archive
  restore: async (id: number) => {
    return await apiPost<{ message: string; archive: Archive }>(`/archives/${id}/restore/`, {});
  },

  // Supprimer une archive
  delete: async (id: number) => {
    return await apiDelete(`/archives/${id}/`);
  },
};
