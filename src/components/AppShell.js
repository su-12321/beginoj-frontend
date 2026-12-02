'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import useAuthStore from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import Sidebar from '@/components/Sidebar'
import UserMenu from '@/components/UserMenu'
import styles from '@/app/layout.module.css'

export default function AppShell({ children }) {
  const fetchCurrentUser = useAuthStore((state) => state.fetchCurrentUser)
  const mode = useThemeStore((state) => state.mode)
  const toggleMode = useThemeStore((state) => state.toggleMode)
  const pathname = usePathname()
  const didFetchCurrentUser = useRef(false)

  useEffect(() => {
    if (didFetchCurrentUser.current) return

    didFetchCurrentUser.current = true
    if (pathname !== '/login') {
      void fetchCurrentUser()
    }
  }, [fetchCurrentUser, pathname])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode)
  }, [mode])

  return (
    <div className={styles.appShell}>
      <Sidebar />
      <div className={styles.mainWrap}>
        <header className={styles.header}>
          <div></div>
          <div className={styles.headerRight}>
            <button className={styles.themeBtn} onClick={toggleMode}>
              {mode === 'dark' ? '明亮模式' : '暗黑模式'}
            </button>
            <UserMenu />
          </div>
        </header>
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  )
}
