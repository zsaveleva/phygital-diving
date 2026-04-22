import api from './client';
import type { TokenResponse, User } from '../types';

export const authApi = {
  register: (data: { email: string; username: string; full_name?: string; password: string }) =>
    api.post<TokenResponse>('/auth/register', data).then((r) => r.data),

  login: (data: { email: string; password: string }) =>
    api.post<TokenResponse>('/auth/login', data).then((r) => r.data),

  me: () => api.get<User>('/auth/me').then((r) => r.data),

  updateProfile: (data: Partial<User>) =>
    api.patch<User>('/auth/me', data).then((r) => r.data),
};
