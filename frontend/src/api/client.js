const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function getToken() {
  return localStorage.getItem('fp_token');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || 'Error en la solicitud');
  }
  return data;
}

export const api = {
  login: (username, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  getReservas: (mes, anio) => {
    const params = new URLSearchParams();
    if (mes) params.set('mes', mes);
    if (anio) params.set('anio', anio);
    const qs = params.toString();
    return request(`/api/reservas${qs ? `?${qs}` : ''}`);
  },

  createReserva: (data) =>
    request('/api/reservas', { method: 'POST', body: JSON.stringify(data) }),

  updateReserva: (id, data) =>
    request(`/api/reservas/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  deleteReserva: (id) =>
    request(`/api/reservas/${id}`, { method: 'DELETE' }),
};

export { getToken };
