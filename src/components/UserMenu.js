'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import useAuthStore from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import styles from './UserMenu.module.css'

const menuItems = [
  { label: '我的资料', path: '/profile' },
  { label: '消息', path: '/message' },
  { label: '云剪贴板', path: '/clipboard' },
  { label: '用户设置', path: '/settings' },
  { label: '团队', path: '/team' }
]

export default function UserMenu() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const router = useRouter()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const mode = useThemeStore((state) => state.mode)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleLogout = async () => {
    setOpen(false)
    await logout()
    router.push('/')
  }

  const handleDeactivate = () => {
    setOpen(false)

    if (window.confirm('确定要注销当前账号吗？此操作不可恢复！')) {
      router.push('/account/delete')
    }
  }

  return (
    <div
      ref={menuRef}
      className={`${styles.container} ${mode === 'dark' ? styles.dark : ''}`}
    >
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {user?.username || '用户'}
      </button>

      {open && (
        <div className={styles.menu} role="menu">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={styles.item}
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            className={styles.item}
            role="menuitem"
            onClick={handleLogout}
          >
            登出
          </button>

          <button
            type="button"
            className={`${styles.item} ${styles.danger}`}
            role="menuitem"
            onClick={handleDeactivate}
          >
            注销
          </button>
        </div>
      )}
    </div>
  )
}
