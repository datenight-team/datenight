// src/components/sidebar-utils.tsx
'use client'
import { useState, useEffect } from 'react'
import { RefreshCw, Loader2, Check, X, Radio, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

// Inherits the surface it sits on: the dark sidebar or the More sheet.
export const UTILITY_CLASS =
  'flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium opacity-90 transition-colors hover:bg-current/10 hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-60'

export function PlexSyncButton() {
  const [state, setState] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')

  async function handleClick() {
    setState('loading')
    try {
      const res = await fetch('/api/plex-sync', { method: 'POST' })
      setState(res.ok ? 'ok' : 'error')
    } catch {
      setState('error')
    } finally {
      setTimeout(() => setState('idle'), 3000)
    }
  }

  const content =
    state === 'loading' ? { icon: <Loader2 className="h-4 w-4 animate-spin" />, text: 'Syncing…' }
    : state === 'ok'    ? { icon: <Check className="h-4 w-4" />, text: 'Synced!' }
    : state === 'error' ? { icon: <X className="h-4 w-4" />, text: 'Failed. Tap to retry' }
    :                     { icon: <RefreshCw className="h-4 w-4" />, text: 'Sync Plex' }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={state === 'loading'}
      className={UTILITY_CLASS}
    >
      <span aria-hidden="true" className="flex-shrink-0">{content.icon}</span>
      {content.text}
    </button>
  )
}

export function StreamingRefreshButton() {
  const [state, setState] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')

  async function handleClick() {
    setState('loading')
    try {
      const res = await fetch('/api/streaming-providers/refresh', { method: 'POST' })
      if (res.ok) {
        setState('ok')
        window.dispatchEvent(new CustomEvent('streaming-refreshed'))
      } else {
        setState('error')
      }
    } catch {
      setState('error')
    } finally {
      setTimeout(() => setState('idle'), 3000)
    }
  }

  const content =
    state === 'loading' ? { icon: <Loader2 className="h-4 w-4 animate-spin" />, text: 'Refreshing…' }
    : state === 'ok'    ? { icon: <Check className="h-4 w-4" />, text: 'Refreshed!' }
    : state === 'error' ? { icon: <X className="h-4 w-4" />, text: 'Failed. Tap to retry' }
    :                     { icon: <Radio className="h-4 w-4" />, text: 'Refresh Streaming' }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={state === 'loading'}
      className={UTILITY_CLASS}
    >
      <span aria-hidden="true" className="flex-shrink-0">{content.icon}</span>
      {content.text}
    </button>
  )
}

export function AskClaudeLink({ className }: { className?: string }) {
  const [href, setHref] = useState('https://claude.ai/')

  useEffect(() => {
    fetch('/api/watched-titles')
      .then((r) => r.json())
      .then((titles: Array<{ title: string; year: number }>) => {
        if (titles.length === 0) return
        const list = titles.map((t) => `- ${t.title} (${t.year})`).join('\n')
        const prompt = `We love Criterion Collection films. Here are the last ${titles.length} films we watched:\n${list}\n\nBased on these, can you recommend other Criterion Collection films we might enjoy?`
        setHref(`https://claude.ai/new?q=${encodeURIComponent(prompt)}`)
      })
      .catch(() => {})
  }, [])

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        UTILITY_CLASS,
        className
      )}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask Claude
    </a>
  )
}
