'use client'
import { useState } from 'react'
import Link from 'next/link'
import { MoreHorizontal, Film, Clapperboard, Settings, Sparkles } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { PlexSyncButton, AskClaudeLink, StreamingRefreshButton, UTILITY_CLASS } from './sidebar-utils'
import { ThemeToggle } from './theme-toggle'
import { Wordmark } from './wordmark'

export function MobileHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="md:hidden bg-shell text-shell-foreground flex items-center justify-between py-1.5 pl-5 pr-2 flex-shrink-0 z-40">
      <Wordmark />

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="More options"
        className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/10"
      >
        <MoreHorizontal className="w-6 h-6" aria-hidden="true" />
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="rounded-t-2xl pb-8">
          <SheetHeader>
            <SheetTitle className="text-left">
              More
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-1 mt-2">
            <Link href="/recommendations" className={UTILITY_CLASS} onClick={() => setOpen(false)}>
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Recommendations</span>
            </Link>
            <a
              href="https://www.criterion.com/shop/browse/list?q=&format=all"
              target="_blank"
              rel="noopener noreferrer"
              className={UTILITY_CLASS}
            >
              <Film className="w-4 h-4" aria-hidden="true" />
              <span>Browse Criterion</span>
            </a>
            <a
              href="https://www.imdb.com/search/title/?title_type=feature"
              target="_blank"
              rel="noopener noreferrer"
              className={UTILITY_CLASS}
            >
              <Clapperboard className="w-4 h-4" aria-hidden="true" />
              <span>Browse IMDB</span>
            </a>
            <PlexSyncButton />
            <StreamingRefreshButton />
            <AskClaudeLink />
            <Link
              href="/settings"
              className={UTILITY_CLASS}
              onClick={() => setOpen(false)}
            >
              <Settings className="w-4 h-4" aria-hidden="true" />
              <span>Settings</span>
            </Link>
            <div className="h-px bg-border my-1.5 mx-1" />
            <ThemeToggle />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
