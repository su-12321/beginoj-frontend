import { Inter } from 'next/font/google'
import AppShell from '@/components/AppShell'
import styles from './layout.module.css'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN" data-theme="light">
      <body className={`${inter.className} ${styles.body}`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
