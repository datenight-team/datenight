// src/components/sidebar.tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PlexSyncButton, StreamingRefreshButton, AskClaudeLink, UTILITY_CLASS } from './sidebar-utils'
import { ThemeToggle } from './theme-toggle'
import { NAV } from './nav-items'
import { Wordmark } from './wordmark'

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 flex-shrink-0 bg-shell text-shell-foreground flex flex-col h-full">
      <div className="px-5 pb-4 pt-6">
        <Wordmark />
      </div>

      {/* Primary nav */}
      <nav className="flex-1 px-3 py-3 flex flex-col gap-0.5">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className={cn(
              'flex h-11 items-center gap-3 rounded-lg px-3 text-base font-medium transition-colors',
              pathname === href
                ? 'bg-stage text-stage-ink font-bold'
                : 'text-shell-muted hover:bg-white/10 hover:text-shell-foreground'
            )}
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Utility links */}
      <div className="px-3 py-3 border-t border-white/15 flex flex-col gap-0.5">
        <PlexSyncButton />
        <StreamingRefreshButton />
        <AskClaudeLink />
        <div className="h-px bg-white/15 my-1.5 mx-1" />
        <ThemeToggle />
        <Link
          href="/settings"
          className={cn(
            UTILITY_CLASS,
            pathname === '/settings' && 'bg-stage text-stage-ink hover:bg-stage hover:text-stage-ink'
          )}
        >
          <Settings className="h-4 w-4" aria-hidden="true" /> Settings
        </Link>
      </div>
    </aside>
  )
}
