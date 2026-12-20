'use client'
import { useState } from 'react'
import { Clapperboard, Info, Handshake, Dices } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Page } from '@/components/page'
import { Empty } from '@/components/states'
import { send } from '@/lib/api'
import { MoviePoster } from '@/components/movie-poster'
import { cn } from '@/lib/utils'
import type { RecommendationsResult, Recommendation } from '@/lib/recommendations'
import { formatRuntime } from '@/lib/utils'

const LOADING_MESSAGES = [
  'Analyzing your taste patterns…',
  'Consulting the cinema oracle…',
  'Scanning 120 years of film history…',
  'Finding your next obsession…',
  'Cross-referencing auteurs and movements…',
]

export default function RecommendationsPage() {
  const [criterionOnly, setCriterionOnly] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState(0)
  const [result, setResult] = useState<RecommendationsResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGetRecommendations = async () => {
    setLoading(true)
    setError(null)
    setResult(null)

    // Rotate loading messages while waiting
    const interval = setInterval(() => {
      setLoadingMsg((m) => (m + 1) % LOADING_MESSAGES.length)
    }, 3500)

    try {
      const res = await fetch('/api/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ criterionOnly }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong')
      } else {
        setResult(data)
      }
    } catch {
      setError('Failed to connect to the recommendations service')
    } finally {
      clearInterval(interval)
      setLoading(false)
    }
  }

  const handleAdd = async (rec: Recommendation) => {
    if (!rec.tmdb) return
    await send('/api/movies', 'POST', {
      title: rec.tmdb.title,
      year: rec.tmdb.year,
      runtime: rec.tmdb.runtime,
      description: rec.tmdb.description,
      posterUrl: rec.tmdb.posterUrl,
      imdbId: rec.tmdb.imdbId,
      tmdbId: rec.tmdb.tmdbId,
    })
    // Refresh to show updated alreadyInList state
    if (result) {
      setResult({
        ...result,
        recommendations: result.recommendations.map((r) =>
          r.title === rec.title ? { ...r, alreadyInList: true } : r
        ),
      })
    }
  }

  return (
    <Page title="Recommendations">
      <div className="max-w-3xl">
      <p className="-mt-2 mb-5 text-base text-muted-foreground">
        Claude looks at what you both agreed on and suggests what to watch next.
      </p>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mb-6">
        <label className="flex min-h-11 cursor-pointer select-none items-center gap-3 text-base has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-ring">
          <input
            type="checkbox"
            className="sr-only"
            checked={criterionOnly}
            onChange={(e) => setCriterionOnly(e.target.checked)}
          />
          <div
            className={cn(
              'relative w-10 h-5 rounded-full transition-colors',
              criterionOnly ? 'bg-primary' : 'bg-input'
            )}
          >
            <span
              className={cn(
                'absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform',
                criterionOnly ? 'translate-x-5' : 'translate-x-0.5'
              )}
            />
          </div>
          <span className="text-sm text-muted-foreground">Criterion Collection only</span>
        </label>

        <Button
          onClick={handleGetRecommendations}
          disabled={loading}
        >
          {loading ? 'Thinking…' : result ? 'Refresh' : 'Get Recommendations'}
        </Button>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="text-center py-16">
          <Clapperboard className="w-10 h-10 mx-auto mb-4 text-primary " aria-hidden="true" />
          <p className="text-primary font-medium animate-pulse">
            {LOADING_MESSAGES[loadingMsg]}
          </p>
          <p className="text-sm text-muted-foreground mt-2">This takes 15–30 seconds</p>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div className="bg-rose-bg border border-rose/30 rounded-xl p-4 text-rose text-sm">
          {error}
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div>
          {/* Claude's reasoning */}
          {result.dataWarning && (
            <div className="bg-downloading-bg border border-downloading/30 rounded-xl p-3 mb-4 text-sm text-downloading flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              {result.dataWarning}
            </div>
          )}
          {result.reasoning && (
            <div className="mb-6">
              <h2 className="mb-1 text-lg font-bold">What you two have in common</h2>
              <p className="max-w-prose text-base leading-relaxed">{result.reasoning}</p>
            </div>
          )}

          {/* Recommendation cards */}
          <div>
            {result.recommendations.map((rec) => (
              <RecommendationCard
                key={`${rec.title}-${rec.year}`}
                rec={rec}
                onAdd={() => handleAdd(rec)}
              />
            ))}
          </div>

          <p className="text-sm text-muted-foreground text-center mt-6">
            Powered by Claude Opus · Based on {result.agreedCount} films you both agreed on
          </p>
        </div>
      )}

      {/* Empty state */}
      {!result && !loading && !error && (
        <Empty title="Ready when you are">
          <p>Rate a few films together first for the best results.</p>
        </Empty>
      )}
      </div>
    </Page>
  )
}

function RecommendationCard({
  rec,
  onAdd,
}: {
  rec: Recommendation
  onAdd: () => Promise<void>
}) {
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState(rec.alreadyInList)
  const [failed, setFailed] = useState(false)

  const handleAdd = async () => {
    if (!rec.tmdb || added) return
    setAdding(true)
    setFailed(false)
    try {
      await onAdd()
      setAdded(true)
    } catch {
      setFailed(true)
    } finally {
      setAdding(false)
    }
  }

  const isConsensus = rec.type === 'consensus'

  return (
    <div className="border-t py-2">
      <div className="flex gap-4 py-4">
        {/* Poster */}
        <MoviePoster posterUrl={rec.tmdb?.posterUrl} title={rec.title} size="md" />

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="mb-1 flex flex-col-reverse items-start justify-between gap-2 sm:flex-row">
            <div>
              <h3 className="font-display text-2xl leading-tight">
                {rec.tmdb?.title ?? rec.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {rec.year} · {rec.director}
                {rec.tmdb?.runtime ? ` · ${formatRuntime(rec.tmdb.runtime)}` : ''}
              </p>
            </div>
            <span
              className={cn(
                'flex-shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold border border-transparent',
                isConsensus ? 'bg-success-bg text-success' : 'bg-violet-bg text-violet'
              )}
            >
              {isConsensus
                ? <><Handshake className="w-3 h-3" aria-hidden="true" /> Consensus</>
                : <><Dices className="w-3 h-3" aria-hidden="true" /> Wild Card</>}
            </span>
          </div>

          <p className="mb-3 text-base leading-relaxed">{rec.reason}</p>
          {failed && <p role="alert" className="mb-2 text-base font-medium text-destructive">That film wasn&apos;t added.</p>}

          {/* Add button */}
          {rec.tmdb ? (
            added ? (
              <span className="text-sm text-muted-foreground">
                {rec.alreadyInList ? 'Already on your list' : 'Added to your list'}
              </span>
            ) : (
              <Button
                size="sm"
                onClick={handleAdd}
                disabled={adding}
              >
                {adding ? 'Adding…' : failed ? 'Try adding again' : 'Add to the list'}
              </Button>
            )
          ) : (
            <span className="text-sm text-muted-foreground italic">
              Search on{' '}
              <a
                href={`https://www.imdb.com/find?q=${encodeURIComponent(rec.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-primary"
              >
                IMDB
              </a>{' '}
              to add manually
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
