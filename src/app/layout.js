// 'use client'

import { Inter } from 'next/font/google'
import { useEffect } from 'react'
import useAuthStore from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import Sidebar from '@/components/Sidebar'
import UserMenu from '@/components/UserMenu'
import styles from './layout.module.css'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  const { fetchCurrentUser, isLoading } = useAuthStore()
  const { mode, toggleMode } = useThemeStore()

  useEffect(() => {
    fetchCurrentUser()
  }, [fetchCurrentUser])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode)
  }, [mode])

  if (isLoading) {
    return (
      <html lang="zh-CN" data-theme={mode}>
        <body className={`${inter.className} ${styles.body}`}>
          <div className={styles.loading}>加载中...</div>
        </body>
      </html>
    )
  }

  return (
    <html lang="zh-CN" data-theme={mode}>
      <body className={`${inter.className} ${styles.body}`}>
        <div className={styles.appShell}>
          {/* 侧边导航 */}
          <Sidebar />
          <div className={styles.mainWrap}>
            {/* 顶部栏 */}
            <header className={styles.header}>
              <div></div>
              <div className={styles.headerRight}>
                <button className={styles.themeBtn} onClick={toggleMode}>
                  {mode === 'dark' ? '明亮模式' : '暗黑模式'}
                </button>
                <UserMenu />
              </div>
            </header>
            {/* 页面内容 */}
            <main className={styles.content}>
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}
