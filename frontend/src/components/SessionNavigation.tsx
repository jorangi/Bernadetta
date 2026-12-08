import { ThemeToggle } from './ThemeToggle'

/** 상단 내비게이션 바 (서비스 로고, 크레딧, 마이페이지, 테마 전환) */
export function SessionNavigation() {
  return (
    <nav className="flex h-14 items-center justify-between border-b border-berna-200 bg-white/80 px-4 backdrop-blur dark:border-berna-800 dark:bg-berna-900/90">
      <div className="flex items-center gap-2">
        <button><img src="/BernadettaIcon.png" alt="Bernadetta" className="h-6 w-6 rounded cursor-pointer" /></button>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          type="button"
          aria-label="크레딧"
          className="flex items-center gap-1.5 rounded-lg border border-berna-200 bg-berna-100/70 px-3 py-1.5 text-xs font-medium text-berna-700 hover:bg-berna-100 dark:border-berna-700 dark:bg-berna-800 dark:text-berna-200 dark:hover:bg-berna-700"
        >
          <img src="/blackcurrant.svg" alt="" className="h-4 w-4" aria-hidden="true" />
          100,000
        </button>
        <button
          type="button"
          aria-label="마이페이지"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-berna-200 bg-berna-100 text-berna-600 hover:bg-berna-200/70 dark:border-berna-700 dark:bg-berna-800 dark:text-berna-300 dark:hover:bg-berna-700"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
          </svg>
        </button>
      </div>
    </nav>
  )
}
