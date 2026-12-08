import { useEffect, useState } from 'react'

const THEME_STORAGE_KEY = 'theme'

function getInitialDark(): boolean {
  const saved = localStorage.getItem(THEME_STORAGE_KEY)
  if (saved === 'dark') return true
  if (saved === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

/** 사이트 전역 다크모드 스위치 */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(getInitialDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
      onClick={() => setIsDark((prev) => !prev)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors ${
        isDark
          ? 'border-berna-600 bg-berna-600'
          : 'border-berna-200 bg-berna-100'
      }`}
    >
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] shadow-xs transition-transform ${
          isDark ? 'translate-x-5.5 text-berna-700' : 'translate-x-0.5 text-berna-600'
        }`}
      >
        {isDark ? (
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-2.5 w-2.5" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="h-2.5 w-2.5"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
          </svg>
        )}
      </span>
    </button>
  )
}
