import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TOKEN_KEY, REFRESH_KEY } from '../constants'

const useAuthStore = create(
  persist(
    (set) => ({
      // ── État ──
      user:            null,
      accessToken:     null,
      isAuthenticated: false,
      lang:            'fr',

      // ── Actions auth ──
      login: (user, accessToken, refreshToken) => {
        localStorage.setItem(TOKEN_KEY,   accessToken)
        localStorage.setItem(REFRESH_KEY, refreshToken)
        set({ user, accessToken, isAuthenticated: true })
      },

      logout: () => {
        localStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(REFRESH_KEY)
        set({ user: null, accessToken: null, isAuthenticated: false })
      },

      updateUser: (updates) =>
        set((state) => ({ user: { ...state.user, ...updates } })),

      // ── Langue ──
      setLang: (lang) => set({ lang }),
    }),
    {
      name: 'ugm-auth',
      partialize: (state) => ({
        user:            state.user,
        accessToken:     state.accessToken,
        isAuthenticated: state.isAuthenticated,
        lang:            state.lang,
      }),
    }
  )
)

export default useAuthStore
