import { create } from 'zustand'
import { messagesAPI } from '../api/api'

export const useMessagesStore = create((set, get) => ({
  messages: [],
  loading: false,
  error: null,

  fetchMessages: async () => {
    set({ loading: true, error: null })
    try {
      const { data } = await messagesAPI.getAll()
      set({ messages: data, loading: false })
    } catch (error) {
      set({ error: error.response?.data?.error || 'Failed to fetch messages', loading: false })
    }
  },

  createMessage: async (content) => {
    try {
      const { data } = await messagesAPI.create(content)
      set({ messages: [data, ...get().messages] })
      return data
    } catch (error) {
      throw error
    }
  },

  deleteMessage: async (id) => {
    try {
      await messagesAPI.delete(id)
      set({ messages: get().messages.filter((m) => m.id !== id) })
    } catch (error) {
      throw error
    }
  },

  likeMessage: async (id) => {
    try {
      const { data } = await messagesAPI.like(id)
      set({
        messages: get().messages.map((m) => (m.id === id ? data : m)),
      })
    } catch (error) {
      throw error
    }
  },

  reportMessage: async (id) => {
    try {
      await messagesAPI.report(id)
      const messages = get().messages.map((m) =>
        m.id === id ? { ...m, reports: m.reports + 1 } : m
      )
      set({ messages })
    } catch (error) {
      throw error
    }
  },
}))
