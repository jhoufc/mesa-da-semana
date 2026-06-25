async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, {
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      ...options,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro inesperado.');
    return data as T;
  } finally {
    clearTimeout(timeout);
  }
}

export const api = {
  auth: {
    register: (body: { name: string; email: string; password: string }) =>
      request('/api/auth/register', { method: 'POST', body: JSON.stringify(body) }),
    login: (body: { email: string; password: string }) =>
      request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
    logout: () => request('/api/auth/logout', { method: 'POST' }),
    me: () => request('/api/auth/me'),
  },
  family: {
    get: () => request('/api/family/me'),
    update: (body: Record<string, unknown>) =>
      request('/api/family/me', { method: 'PATCH', body: JSON.stringify(body) }),
  },
  incomes: {
    list: () => request('/api/incomes'),
    create: (body: Record<string, unknown>) =>
      request('/api/incomes', { method: 'POST', body: JSON.stringify(body) }),
    update: (id: string, body: Record<string, unknown>) =>
      request(`/api/incomes/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    remove: (id: string) =>
      request(`/api/incomes/${id}`, { method: 'DELETE' }),
  },
  expenses: {
    list: () => request('/api/expenses'),
    create: (body: Record<string, unknown>) =>
      request('/api/expenses', { method: 'POST', body: JSON.stringify(body) }),
    update: (id: string, body: Record<string, unknown>) =>
      request(`/api/expenses/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    remove: (id: string) =>
      request(`/api/expenses/${id}`, { method: 'DELETE' }),
  },
  items: {
    global: () => request('/api/items/global'),
    family: () => request('/api/items/family'),
    importDefaults: () =>
      request('/api/items/import-defaults', { method: 'POST' }),
    create: (body: Record<string, unknown>) =>
      request('/api/items/family', { method: 'POST', body: JSON.stringify(body) }),
    update: (id: string, body: Record<string, unknown>) =>
      request(`/api/items/family/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    updatePrice: (id: string, body: { price: number; preferredStore?: string }) =>
      request(`/api/items/family/${id}/price`, { method: 'PATCH', body: JSON.stringify(body) }),
    remove: (id: string) =>
      request(`/api/items/family/${id}`, { method: 'DELETE' }),
  },
  plans: {
    summary: () => request('/api/plans/summary'),
    generate: (budget?: number) =>
      request('/api/plans/generate', { method: 'POST', body: JSON.stringify(budget != null ? { budget } : {}) }),
    list: () => request('/api/plans'),
    get: (id: string) => request(`/api/plans/${id}`),
    save: (id: string, title: string) =>
      request(`/api/plans/${id}/save`, { method: 'PATCH', body: JSON.stringify({ title }) }),
    clone: (id: string) =>
      request(`/api/plans/${id}/clone`, { method: 'POST' }),
    manual: (body: { title: string; items: Array<{ name: string; quantity: number; estimatedPrice: number }>; budget?: number }) =>
      request('/api/plans/manual', { method: 'POST', body: JSON.stringify(body) }),
    checkItem: (id: string, itemIndex: number) =>
      request(`/api/plans/${id}/check/${itemIndex}`, { method: 'PATCH' }),
    remove: (id: string) =>
      request(`/api/plans/${id}`, { method: 'DELETE' }),
  },
};
