import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? 'https://joura-api.runasp.net/api' : '/api');

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('intrip_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // Clear invalid or expired session tokens
      if (localStorage.getItem('intrip_token')) {
        localStorage.removeItem('intrip_token');
        localStorage.removeItem('intrip_user');
      }
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
};

export const tripsApi = {
  getAll: (params) => api.get('/trips', { params }),
  getById: (id) => api.get(`/trips/${id}`),
  create: (data) => api.post('/trips', data),
  update: (id, data) => api.put(`/trips/${id}`, data),
  delete: (id) => api.delete(`/trips/${id}`),
};

export const categoriesApi = {
  getAll: () => api.get('/categories'),
};

export const destinationsApi = {
  getAll: () => api.get('/destinations'),
};

export const bookingsApi = {
  create: (data) => api.post('/bookings', data),
  getMyBookings: () => api.get('/bookings/my-bookings'),
  getAllBookings: () => api.get('/bookings/all'),
  updateStatus: (id, status) => api.patch(`/bookings/${id}/status`, { status }),
};

export const statsApi = {
  getStats: () => api.get('/stats'),
};

export const chatApi = {
  sendMessage: (message) => api.post('/chat', { message }),
};

export default api;
