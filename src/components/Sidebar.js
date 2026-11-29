'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import useAuthStore from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import { base, staff, superuser } from '@/config/menuConfig'
import styles from './Sidebar.module.css'

export default function Sidebar() {
  const pathname = usePathname()
  const user = useAuthStore((state) => state.user)
  const mode = useThemeStore((state) => state.mode)

  const visibleMenus = [
    ...base,
    ...(user?.is_staff ? staff : []),
    ...(user?.is_superuser ? superuser : [])
  ]

  return (
    <aside className={`${styles.sidebar} ${mode === 'dark' ? styles.dark : ''}`}>
      <div className={styles.brand}>BeginOJ</div>
      <nav className={styles.nav} aria-label="主导航">
        {visibleMenus.map((item) => {
          const active =
            pathname === item.path ||
            (item.path !== '/' && pathname.startsWith(`${item.path}/`))

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`${styles.item} ${active ? styles.active : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
