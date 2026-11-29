import { create } from 'zustand'
import request from '@/utils/request'

const useAuthStore = create((set) => ({
  user: null,
  isLoading: true,

  // 获取当前登录用户信息
  fetchCurrentUser: async () => {
    try {
      const res = await request.get('/api/auth/me/')
      set({ user: res.data, isLoading: false })
      return res.data
    } catch (err) {
      set({ user: null, isLoading: false })
      return null
    }
  },

  // 登录
  login: async (username, password) => {
    const res = await request.post('/api/auth/login/', { username, password })
    return res
  },

  // 登出
  logout: async () => {
    await request.post('/api/auth/logout/')
    set({ user: null })
  }
}))

export default useAuthStore
