'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Film, Clapperboard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Page } from '@/components/page'
import { Input } from '@/components/ui/input'
import type { MoviePreview } from '@/types'
import { formatRuntime } from '@/lib/utils'

export default function AddMoviePage() {
  const router = useRouter()
  const [url, setUrl] = useState('')
  const [preview, setPreview] = useState<MoviePreview | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePreview = async () => {
    setError(null)
    setPreview(null)
    setLoading(true)
    try {
      const res = await fetch('/api/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      if (!res.ok) {
        const err = await res.json()
        setError(err.error ?? 'Failed to look up movie')
        return
      }
      setPreview(await res.json())
    } catch {
      setError("Couldn't reach the app. Check your connection and try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = async () => {
    if (!preview) return
    setSaving(true)
    try {
      const res = await fetch('/api/movies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preview),
      })
      if (!res.ok) {
        setError('Failed to add movie')
        return
      }
      router.push('/watchlist')
    } catch {
      setError('Failed to add movie')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Page title="Add a Movie">
      <div className="max-w-xl">
      <label htmlFor="film-url" className="mb-2 block text-base font-bold">IMDB or Criterion link</label>

      <div className="flex gap-2 mb-2">
        <Input
          id="film-url"
          placeholder="Paste an IMDB or Criterion URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handlePreview()}
          inputMode="url"
        />
        <Button
          onClick={handlePreview}
          disabled={!url.trim() || loading}
          className="shrink-0"
        >
          {loading ? 'Looking…' : 'Preview'}
        </Button>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-base font-medium text-destructive">{error}</p>
      )}

      <p className="text-sm text-muted-foreground">
        Supports imdb.com/title/... and criterion.com/films/... URLs
      </p>

      <div className="flex gap-4 text-sm text-muted-foreground mb-6">
        <a
          href="https://www.criterion.com/shop/browse/list?q=&format=all"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-4 hover:text-foreground transition-colors"
        >
          <Film className="h-4 w-4" aria-hidden="true" /> Browse Criterion
        </a>
        <a
          href="https://www.imdb.com/search/title/?title_type=feature"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-4 hover:text-foreground transition-colors"
        >
          <Clapperboard className="h-4 w-4" aria-hidden="true" /> Browse IMDB
        </a>
      </div>

      {preview && (
        <div className="rounded-xl bg-card p-5">
          <div className="flex gap-4">
            {preview.posterUrl && (
              <Image
                src={preview.posterUrl}
                alt={preview.title}
                width={80}
                height={120}
                className="rounded-lg object-cover flex-shrink-0"
              />
            )}
            <div className="flex-1 min-w-0">
              <h2 className="font-display text-2xl leading-tight">{preview.title}</h2>
              <p className="mb-2 text-base text-muted-foreground">
                {preview.year} · {formatRuntime(preview.runtime)}
              </p>
              <p className="line-clamp-4 text-base leading-relaxed">{preview.description}</p>
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setPreview(null)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleAdd}
              disabled={saving}
            >
              {saving ? 'Adding…' : 'Add to List'}
            </Button>
          </div>
        </div>
      )}
      </div>
    </Page>
  )
}
