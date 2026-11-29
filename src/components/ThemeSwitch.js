'use client'
import { useThemeStore } from '@/store/themeStore'
export default function ThemeSwitch(){
  const {mode, toggleMode} = useThemeStore()
  return (
    <button onClick={toggleMode} style={{padding:'6px 10px',borderRadius:6,cursor:'pointer'}}>
      {mode === 'light' ? '暗黑' : '明亮'}
    </button>
  )
}
