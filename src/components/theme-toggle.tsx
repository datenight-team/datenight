'use client'
import { useEffect, useState } from 'react'
import { Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  // The server can't know the theme, so read it after hydration.
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), [])

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {}
  }

  return (
    <div className={cn('flex items-center justify-between gap-2 min-h-11 px-3 rounded-lg', className)}>
      <span className="flex items-center gap-3 text-sm font-medium opacity-90">
        <Moon className="h-4 w-4" aria-hidden="true" />
        Dark Mode
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={dark}
        aria-label="Toggle dark mode"
        onClick={toggle}
        className={cn(
          'relative h-11 w-12 shrink-0 rounded-lg before:absolute before:inset-x-0 before:top-2 before:h-7 before:rounded-full before:transition-colors',
          dark ? 'before:bg-stage' : 'before:bg-[#7d88cf]'
        )}
      >
        <span
          className={cn(
            'absolute left-1 top-3 block h-5 w-5 rounded-full bg-white transition-transform',
            dark && 'translate-x-5 bg-stage-ink'
          )}
        />
      </button>
    </div>
  )
}
