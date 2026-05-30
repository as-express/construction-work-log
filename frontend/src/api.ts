import type { WorkLog, WorkLogPayload, WorkType } from './types';

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api';

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? `Ошибка ${res.status}`);
  }
  if (res.status === 204) return undefined as unknown as T;
  return res.json();
}

export const api = {
  getWorkTypes: () => req<WorkType[]>('/work-types'),

  getLogs: (params?: { dateFrom?: string; dateTo?: string; sort?: 'ASC' | 'DESC' }) => {
    const q = new URLSearchParams();
    if (params?.dateFrom) q.set('dateFrom', params.dateFrom);
    if (params?.dateTo) q.set('dateTo', params.dateTo);
    if (params?.sort) q.set('sort', params.sort);
    return req<WorkLog[]>(`/work-logs?${q}`);
  },

  createLog: (data: WorkLogPayload) =>
    req<WorkLog>('/work-logs', { method: 'POST', body: JSON.stringify(data) }),

  updateLog: (id: number, data: Partial<WorkLogPayload>) =>
    req<WorkLog>(`/work-logs/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),

  deleteLog: (id: number) => req<void>(`/work-logs/${id}`, { method: 'DELETE' }),
};
