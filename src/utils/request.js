import axios from 'axios'

const request = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10000,
  // 允许跨域携带 Cookie
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 响应拦截器
request.interceptors.response.use(
  response => {
    return response.data
  },
  async error => {
    const originalRequest = error.config

    // 尝试刷新 Token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        // 刷新接口自动读取 Cookie 里的 refresh_token
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/refresh/`,
          {},
          { withCredentials: true }
        )
        // 刷新成功，重试原请求
        return request(originalRequest)
      } catch (refreshError) {
        // 刷新失败，跳登录页
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default request
