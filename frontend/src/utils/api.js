const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export const api = {
  baseURL: API_URL,
  get: (endpoint) => `${API_URL}${endpoint}`,
};

export default api;

