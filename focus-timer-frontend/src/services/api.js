import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const sessionAPI = {
  getAllSessions: () => api.get('/sessions'),
  createSession: (data) => api.post('/sessions', data),
  getSessionById: (id) => api.get(`/sessions/${id}`)
};

export const appAPI = {
  getAllApps: () => api.get('/apps'),
  createAppUsage: (data) => api.post('/apps', data),
  updateAppCategory: (appName, category) => 
    api.put('/apps/category', { appName, category }),
  getAppsByCategory: (category) => api.get(`/apps/category/${category}`),
  getAppStats: () => api.get('/apps/stats')
};

export const statsAPI = {
  getDailyStats: (date) => api.get('/stats/daily', { params: { date } }),
  getWeeklyStats: () => api.get('/stats/weekly'),
  getAppUsageStats: (date) => api.get('/stats/apps', { params: { date } })
};

export default api;
