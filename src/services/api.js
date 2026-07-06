import axios from 'axios';

const api = axios.create({
  baseURL: 'https://mydomainguard-backend.vercel.app/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to automatically add authorization token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: async (name, email, password) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
};

// Domain endpoints
export const domainAPI = {
  getDomains: async () => {
    const response = await api.get('/domains');
    return response.data;
  },
  addDomain: async (domainData) => {
    const response = await api.post('/domains', domainData);
    return response.data;
  },
  updateDomain: async (id, domainData) => {
    const response = await api.put(`/domains/${id}`, domainData);
    return response.data;
  },
  deleteDomain: async (id) => {
    const response = await api.delete(`/domains/${id}`);
    return response.data;
  },
};

export default api;
