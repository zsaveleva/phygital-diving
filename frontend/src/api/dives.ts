import api from './client';
import type { DiveSession, CyberSession, TrainingLog, DashboardStats } from '../types';

export const divesApi = {
  list: (skip = 0, limit = 20) =>
    api.get<DiveSession[]>('/dives/', { params: { skip, limit } }).then((r) => r.data),
  create: (data: Omit<DiveSession, 'id' | 'user_id' | 'points_earned' | 'created_at'>) =>
    api.post<DiveSession>('/dives/', data).then((r) => r.data),
  delete: (id: number) => api.delete(`/dives/${id}`),
};

export const cyberApi = {
  list: (skip = 0, limit = 20) =>
    api.get<CyberSession[]>('/cyber/', { params: { skip, limit } }).then((r) => r.data),
  create: (data: Omit<CyberSession, 'id' | 'user_id' | 'points_earned' | 'created_at'>) =>
    api.post<CyberSession>('/cyber/', data).then((r) => r.data),
  delete: (id: number) => api.delete(`/cyber/${id}`),
};

export const trainingApi = {
  list: (skip = 0, limit = 30) =>
    api.get<TrainingLog[]>('/training/', { params: { skip, limit } }).then((r) => r.data),
  create: (data: {
    activity_type: string; title: string; log_date: string;
    duration_minutes: number; intensity: number; notes?: string;
  }) => api.post<TrainingLog>('/training/', data).then((r) => r.data),
  delete: (id: number) => api.delete(`/training/${id}`),
};

export const statsApi = {
  dashboard: () => api.get<DashboardStats>('/stats/dashboard').then((r) => r.data),
};
