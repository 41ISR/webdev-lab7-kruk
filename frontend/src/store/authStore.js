import { create } from 'zustand'
import { authAPI } from '../api/api'

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false,
  loading: false,
  error: null,

  login: async (credentials) => {
    set({ loading: true, error: null })
    try {
      const { data } = await authAPI.login(credentials)
      localStorage.setItem('token', data.token)
      set({ user: data.user, token: data.token, isAuthenticated: true, loading: false })
      return data
    } catch (error) {
      set({ error: error.response?.data?.error || 'Login failed', loading: false })
      throw error
    }
  },

  register: async (credentials) => {
    set({ loading: true, error: null })
    try {
      const { data } = await authAPI.register(credentials)
      localStorage.setItem('token', data.token)
      set({ user: data.user, token: data.token, isAuthenticated: true, loading: false })
      return data
    } catch (error) {
      set({ error: error.response?.data?.error || 'Registration failed', loading: false })
      throw error
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null, isAuthenticated: false })
  },

  checkAuth: async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      set({ isAuthenticated: false })
      return
    }
    try {
      const { data } = await authAPI.me()
      set({ user: data, isAuthenticated: true })
    } catch (error) {
      localStorage.removeItem('token')
      set({ user: null, token: null, isAuthenticated: false })
    }
  },
}))
