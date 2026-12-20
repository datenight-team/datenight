'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FilmSheet } from '@/components/film-sheet'
import { FilterBar } from '@/components/filter-bar'
import { MovieRow } from '@/components/movie-row'
import { Notice, useNotice } from '@/components/notice'
import { Page } from '@/components/page'
import { RatingDialog } from '@/components/rating-dialog'
import { Empty, LoadFailed, Skeleton } from '@/components/states'
import { useFilms } from '@/hooks/use-films'
import { send } from '@/lib/api'
import { groupOf, myProviders, type FilmGroup } from '@/lib/films'
import type { Movie } from '@/types'

const GROUPS: { value: FilmGroup; label: string }[] = [
  { value: 'ready', label: 'Ready' },
  { value: 'coming', label: 'On the way' },
  { value: 'wanted', label: 'Not downloaded' },
]

export default function WatchlistPage() {
  const { movies, setMovies, userNames, seerrUrl, serviceIds, state, load, refresh } = useFilms()
  const { notice, show, error, clear } = useNotice()
  const [openId, setOpenId] = useState<number | null>(null)
  const [rating, setRating] = useState<Movie | null>(null)
  const [search, setSearch] = useState('')
  const [group, setGroup] = useState<string | null>(null)
  const [streamable, setStreamable] = useState(false)

  const open = movies.find((m) => m.id === openId)
  const shown = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!streamable || myProviders(m, serviceIds).length > 0) &&
      (group === null || groupOf(m, serviceIds) === group)
  )

  const download = async (movie: Movie) => {
    setOpenId(null)
    try {
      await send(`/api/movies/${movie.id}/download`, 'POST')
      show({ text: `${movie.title} is queued to download.` })
      await refresh()
    } catch {
      error(`Couldn't request ${movie.title}. Check the Seerr settings.`, () => download(movie))
    }
  }
  const move = async (movie: Movie, newIndex: number) => {
    const before = movies
    const next = movies.filter((m) => m.id !== movie.id)
    next.splice(newIndex, 0, movie)
    setMovies(next)
    try {
      await send(`/api/movies/${movie.id}/reorder`, 'PATCH', { newIndex })
    } catch {
      setMovies(before)
      error(`Couldn't move ${movie.title}.`, () => move(movie, newIndex))
    }
  }
  const remove = async (movie: Movie, deleteFile: boolean) => {
    setOpenId(null)
    try {
      if (deleteFile) {
        const { ok } = await send<{ ok: boolean }>(`/api/movies/${movie.id}/seerr`, 'DELETE')
        if (!ok) throw new Error('file not deleted')
      }
      await send(`/api/movies/${movie.id}`, 'DELETE')
      setMovies((prev) => prev.filter((m) => m.id !== movie.id))
      show({ text: `${movie.title} removed${deleteFile ? ' and its file deleted' : ''}.` })
    } catch {
      error(
        deleteFile ? `Couldn't delete the file, so ${movie.title} is still on the list.` : `Couldn't remove ${movie.title}.`,
        () => remove(movie, deleteFile)
      )
    }
  }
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
    if (outcome === 'marked') {
      show({ text: `${movie.title} moved to Watched.`, action: { label: 'Undo', run: () => undoWatched(movie) } })
    }
    await refresh().catch(() => error("Couldn't refresh the list.", load))
  }

  const filtering = search !== '' || group !== null || streamable
  const readyCount = movies.filter((m) => groupOf(m, serviceIds) === 'ready').length

  return (
    <Page title="Watch List" aside={state === 'ready' ? `${movies.length} films, ${readyCount} ready` : undefined}>
      <Notice notice={notice} onClear={clear} />
      {state === 'loading' && <div className="space-y-3">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-16" />)}</div>}
      {state === 'error' && <LoadFailed onRetry={load} />}
      {state === 'ready' && movies.length === 0 && (
        <Empty title="No films yet">
          <p>Paste an IMDB or Criterion link to add your first one.</p>
          <Button asChild><Link href="/add">Add a film</Link></Button>
        </Empty>
      )}
      {state === 'ready' && movies.length > 0 && (
        <>
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            buttons={GROUPS}
            activeButton={group}
            onButtonChange={setGroup}
            extraPills={serviceIds.length > 0 ? [{ label: 'Streamable', active: streamable, onToggle: () => setStreamable((v) => !v) }] : undefined}
          />
          {shown.length === 0 && filtering && (
            <Empty title="No films match">
              <Button variant="outline" onClick={() => { setSearch(''); setGroup(null); setStreamable(false) }}>Clear search and filters</Button>
            </Empty>
          )}
          {GROUPS.map(({ value, label }) => {
            const films = shown.filter((m) => groupOf(m, serviceIds) === value)
            return films.length === 0 ? null : (
              <section key={value} aria-labelledby={`group-${value}`} className="mt-7">
                <h2 id={`group-${value}`} className="mb-1 text-lg font-bold">
                  {label} <span className="font-medium text-muted-foreground">{films.length}</span>
                </h2>
                <ul className="divide-y">
                  {films.map((m) => <li key={m.id}><MovieRow movie={m} serviceIds={serviceIds} onOpen={() => setOpenId(m.id)} /></li>)}
                </ul>
              </section>
            )
          })}
        </>
      )}
      {open && (
        <FilmSheet
          movie={open}
          serviceIds={serviceIds}
          seerrUrl={seerrUrl}
          index={movies.indexOf(open)}
          total={movies.length}
          onClose={() => setOpenId(null)}
          onWatched={() => { setOpenId(null); setRating(open) }}
          onDownload={() => download(open)}
          onMove={(i) => move(open, i)}
          onRemove={(deleteFile) => remove(open, deleteFile)}
        />
      )}
      {rating && <RatingDialog movie={rating} open userNames={userNames} onClose={closeRating} />}
    </Page>
  )
}
