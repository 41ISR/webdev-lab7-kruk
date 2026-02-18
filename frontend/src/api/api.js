import axios from 'axios'

const API_URL = 'http://localhost:3001/api'

const api = axios.create({
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
}

export const messagesAPI = {
  getAll: () => api.get('/messages'),
  create: (content) => api.post('/messages', { content }),
  delete: (id) => api.delete(`/messages/${id}`),
  like: (id) => api.post(`/messages/${id}/like`),
  report: (id) => api.post(`/messages/${id}/report`),
}

export const statsAPI = {
  get: () => api.get('/stats'),
}

export default api
