'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { NAV } from './nav-items'

// Five tabs fit a thumb. Recommendations lives in More and on Tonight.
const TABS = NAV.filter((item) => item.href !== '/recommendations')

export function MobileBottomNav() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Main"
      className="flex shrink-0 justify-around bg-shell px-1 pt-1 md:hidden"
      style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
    >
      {TABS.map(({ href, short, icon: Icon }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg text-xs',
              active ? 'font-bold text-stage' : 'font-medium text-shell-muted'
            )}
          >
            <span
              aria-hidden="true"
              className={cn('flex h-7 w-12 items-center justify-center rounded-full', active && 'bg-stage text-stage-ink')}
            >
              <Icon className="h-5 w-5" />
            </span>
            {short}
          </Link>
        )
      })}
    </nav>
  )
}
