'use client'
import { useEffect } from 'react'
import { Inter } from 'next/font/google'
import useAuthStore from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  const { fetchCurrentUser, isLoading } = useAuthStore()
  const { mode } = useThemeStore()

  useEffect(() => {
    fetchCurrentUser()
  }, [])

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', mode)
  },[mode])

  return (
    <html lang="zh-CN" data-theme={mode}>
      <body className={inter.className} style={
        mode === 'dark' ? {background:'#111827',color:'#f3f4f6'} : {background:'#fff',color:'#111'}
      }>
        {isLoading ? <div style={{ padding: 40 }}>加载中...</div> : children}
      </body>
    </html>
  )
}
