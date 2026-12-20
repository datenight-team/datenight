'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronRight, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Faces } from '@/components/faces'
import { MoviePoster } from '@/components/movie-poster'
import { Notice, useNotice } from '@/components/notice'
import { Page } from '@/components/page'
import { RatingDialog } from '@/components/rating-dialog'
import { Empty, LoadFailed, Skeleton } from '@/components/states'
import { useFilms } from '@/hooks/use-films'
import { recall, remember, send } from '@/lib/api'
import { myProviders, readyFilms, whereToWatch } from '@/lib/films'
import { formatRuntime } from '@/lib/utils'
import type { Movie } from '@/types'

const PICK_KEY = 'datenight-pick'
const SEEN_KEY = 'datenight-ready-seen'

export default function TonightPage() {
  const { movies, userNames, serviceIds, state, load, refresh } = useFilms()
  const { notice, show, error, clear } = useNotice()
  const [shownId, setShownId] = useState<number | null>(null)
  const [pickedId, setPickedId] = useState<number | null>(null)
  const [justReady, setJustReady] = useState<number[]>([])
  const [rating, setRating] = useState<Movie | null>(null)

  useEffect(() => setPickedId(Number(recall(PICK_KEY)) || null), [])

  const ready = readyFilms(movies, serviceIds)
  const readyIds = ready.map((m) => m.id).join()

  // Films that became ready since the last visit on this device stay marked for this visit.
  useEffect(() => {
    if (state !== 'ready') return
    const ids = readyIds ? readyIds.split(',') : []
    const seen = recall(SEEN_KEY)
    if (seen !== null) {
      const before = seen.split(',')
      const fresh = ids.filter((id) => !before.includes(id)).map(Number)
      if (fresh.length) setJustReady((prev) => [...prev, ...fresh])
    }
    remember(SEEN_KEY, ids.join())
  }, [state, readyIds])
  const picked = ready.find((m) => m.id === pickedId)
  const film = picked ?? ready.find((m) => m.id === shownId) ?? ready[0]
  const others = ready.filter((m) => m.id !== film?.id)

  const pick = (id: number | null) => {
    setPickedId(id)
    remember(PICK_KEY, id === null ? null : String(id))
  }
  const next = () => setShownId(ready[(ready.findIndex((m) => m.id === film.id) + 1) % ready.length].id)

  const undoWatched = async (movie: Movie) => {
    try {
      await send(`/api/movies/${movie.id}/watched`, 'DELETE')
      await refresh()
    } catch {
      error(`Couldn't put ${movie.title} back on the list.`, () => undoWatched(movie))
    }
  }
  const closeRating = async (outcome: 'unmarked' | 'marked' | 'rated') => {
    const movie = rating
    setRating(null)
    if (!movie || outcome === 'unmarked') return
    pick(null)
    if (outcome === 'marked') {
      show({ text: `${movie.title} moved to Watched.`, action: { label: 'Undo', run: () => undoWatched(movie) } })
    }
    await refresh().catch(() => error("Couldn't refresh your films.", load))
  }

  const link = film && film.seerrStatus !== 'available' && myProviders(film, serviceIds).length > 0 ? film.streamingLink : null

  return (
    <Page title="Tonight" aside={state === 'ready' ? `${ready.length} ready to watch` : undefined}>
      <Notice notice={notice} onClear={clear} />
      {state === 'loading' && <Skeleton className="h-[26rem]" />}
      {state === 'error' && <LoadFailed onRetry={load} />}
      {state === 'ready' && !film && (
        <Empty title="Nothing is ready yet">
          <p>Films appear here once they are on Plex or on one of your streaming services.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild><Link href="/watchlist">Open the list</Link></Button>
            <Button asChild variant="outline"><Link href="/match-night">Find films together</Link></Button>
          </div>
        </Empty>
      )}
      {state === 'ready' && film && (
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <section aria-labelledby="tonight-film" className="cut-field -mx-5 pb-9 md:mx-0">
            <Faces className="h-48 md:h-64">
              <div key={film.id} className="mt-6 w-24 overflow-hidden rounded-md shadow-lg animate-in fade-in zoom-in-95 duration-200 md:w-32">
                <MoviePoster posterUrl={film.posterUrl} title={film.title} size="lg" />
              </div>
            </Faces>
            <div className="px-5 pt-4 md:px-8">
              <h2 id="tonight-film" className="font-display text-4xl leading-none md:text-5xl">{film.title}</h2>
              <p className="mt-2 text-base font-bold">
                {film.year} · {formatRuntime(film.runtime)} · {whereToWatch(film, serviceIds)}
              </p>
              {film.matchedViaSwipe && <p className="text-base font-medium">You both said yes to this one.</p>}
              <div className="mt-4 flex gap-3">
                {picked ? (
                  <>
                    <Button size="lg" className="flex-1 bg-stage-ink px-4 text-white hover:bg-stage-ink/90" onClick={() => setRating(film)}>
                      We watched it
                    </Button>
                    <Button size="lg" className="bg-stage-soft px-4 text-stage-ink hover:bg-white" onClick={() => pick(null)}>
                      Change film
                    </Button>
                  </>
                ) : (
                  <>
                    <Button size="lg" className="flex-1 bg-stage-ink px-4 text-white hover:bg-stage-ink/90" onClick={() => pick(film.id)}>
                      Watch this tonight
                    </Button>
                    {ready.length > 1 && (
                      <Button size="lg" className="bg-stage-soft px-4 text-stage-ink hover:bg-white" onClick={next}>
                        Not tonight
                      </Button>
                    )}
                  </>
                )}
              </div>
              {picked && (
                <p className="mt-3 text-base font-medium">
                  {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-bold underline underline-offset-4">
                      Open on {whereToWatch(film, serviceIds)} <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    `${film.seerrStatus === 'available' ? 'It\u2019s on Plex' : `It\u2019s on ${whereToWatch(film, serviceIds)}`}. Enjoy the film.`
                  )}
                </p>
              )}
            </div>
          </section>
          <section aria-labelledby="also-ready" className="lg:pt-4">
            <h2 id="also-ready" className="mb-1 text-lg font-bold">{others.length ? 'Also ready' : 'That\u2019s the only one ready'}</h2>
            <ul className="divide-y">
              {others.slice(0, 6).map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={() => { pick(null); setShownId(m.id) }} className="flex w-full items-center gap-4 rounded-lg py-2.5 text-left hover:bg-accent">
                    <MoviePoster posterUrl={m.posterUrl} title="" size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-bold">{m.title}</span>
                      {justReady.includes(m.id) && (
                        <span className="my-0.5 inline-block rounded-full bg-success-bg px-2.5 py-0.5 text-sm font-bold text-success">Just ready</span>
                      )}
                      <span className="block text-sm text-muted-foreground">{m.year} · {formatRuntime(m.runtime)}</span>
                    </span>
                    <span className="max-w-28 text-right text-sm font-medium text-success sm:max-w-none">{whereToWatch(m, serviceIds)}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-col">
              <Link href="/watchlist" className="inline-flex min-h-11 items-center gap-1 font-bold underline underline-offset-4">
                See all {movies.length} films <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/recommendations" className="inline-flex min-h-11 items-center gap-1 font-bold underline underline-offset-4">
                Ask for a recommendation <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      )}
      {rating && <RatingDialog movie={rating} open userNames={userNames} onClose={closeRating} />}
    </Page>
  )
}
