import { create } from 'zustand'
import * as authApi from '@/api/auth'
import type { User } from '@/types/user'

const TOKEN_KEY = 'crm_auth_token'

interface AuthState {
  user: User | null
  token: string | null
  status: 'idle' | 'restoring' | 'authenticated' | 'unauthenticated'
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  restore: () => Promise<void>
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  status: 'idle',
  error: null,

  async login(email, password) {
    set({ error: null })
    const { user, token } = await authApi.login(email, password)
    localStorage.setItem(TOKEN_KEY, token)
    set({ user, token, status: 'authenticated' })
  },

  async logout() {
    await authApi.logout()
    localStorage.removeItem(TOKEN_KEY)
    set({ user: null, token: null, status: 'unauthenticated' })
  },

  async restore() {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      set({ status: 'unauthenticated' })
      return
    }
    set({ status: 'restoring' })
    try {
      const user = await authApi.restoreSession(token)
      set({ user, token, status: 'authenticated' })
    } catch {
      localStorage.removeItem(TOKEN_KEY)
      set({ user: null, token: null, status: 'unauthenticated' })
    }
  },

  setUser(user) {
    set({ user })
  },
}))
