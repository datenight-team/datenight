'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { send } from '@/lib/api'

/** Deleting the file is always a separate, confirmed choice. */
export function CleanupFile({ movieId }: { movieId: number }) {
  const [state, setState] = useState<'idle' | 'confirm' | 'loading' | 'done' | 'error'>('idle')

  const run = async () => {
    setState('loading')
    try {
      const { ok } = await send<{ ok: boolean }>(`/api/movies/${movieId}/seerr`, 'DELETE')
      setState(ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'loading') return <p role="status" className="py-2.5 text-base">Deleting the file…</p>
  if (state === 'done') return <p role="status" className="py-2.5 text-base font-medium text-success">File deleted. Your reviews stay here.</p>
  if (state === 'confirm' || state === 'error') {
    return (
      <div className="w-full space-y-2" role={state === 'error' ? 'alert' : undefined}>
        <p className="text-base font-medium">
          {state === 'error' ? "The file wasn't deleted. Check that Seerr can reach Radarr." : 'Delete the file for good? Your reviews stay here.'}
        </p>
        <div className="flex gap-3">
          <Button variant="destructive" onClick={run}>{state === 'error' ? 'Try again' : 'Delete the file'}</Button>
          <Button variant="outline" onClick={() => setState('idle')}>Keep it</Button>
        </div>
      </div>
    )
  }
  return (
    <button type="button" onClick={() => setState('confirm')} className="min-h-11 text-base font-medium underline underline-offset-4">
      Clean up from Plex
    </button>
  )
}
