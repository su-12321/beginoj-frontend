import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  mode: 'light',
  toggleMode: () => set(s => ({ mode: s.mode === 'light' ? 'dark' : 'light' })),
}))

