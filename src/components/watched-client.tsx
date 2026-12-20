'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FilterBar } from './filter-bar'
import { MovieCard } from './movie-card'
import { Notice, useNotice } from './notice'
import { Empty } from './states'
import { send } from '@/lib/api'
import type { Movie, User } from '@/types'

type ActiveFilter = 'agreed' | 'disagreed' | 'needs_user1' | 'needs_user2'

interface WatchedClientProps {
  movies: Movie[]
  userNames: Record<User, string>
  seerrUrl?: string | null
}

export function WatchedClient({ movies, userNames, seerrUrl }: WatchedClientProps) {
  const router = useRouter()
  const { notice, show, error, clear } = useNotice()
  const [hidden, setHidden] = useState<number[]>([])
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState<ActiveFilter | null>(null)

  const buttons = [
    { label: 'Agreed',                     value: 'agreed' },
    { label: 'Disagreed',                  value: 'disagreed' },
    { label: `Needs ${userNames.user1}`,    value: 'needs_user1' },
    { label: `Needs ${userNames.user2}`,    value: 'needs_user2' },
  ]

  const lowerSearch = search.toLowerCase()
  const filteredMovies = movies.filter((m) => {
    if (hidden.includes(m.id)) return false
    if (!m.title.toLowerCase().includes(lowerSearch)) return false
    if (activeFilter === null) return true
    const ratings = m.ratings ?? []
    if (activeFilter === 'needs_user1') return !ratings.some((r) => r.user === 'user1')
    if (activeFilter === 'needs_user2') return !ratings.some((r) => r.user === 'user2')
    if (ratings.length < 2) return false
    const agreed = ratings[0].rating === ratings[1].rating
    return activeFilter === 'agreed' ? agreed : !agreed
  })

  const putBack = async (movie: Movie) => {
    try {
      await send(`/api/movies/${movie.id}/watched`, 'DELETE')
      setHidden((ids) => [...ids, movie.id])
      show({ text: `${movie.title} is back on the list.` })
      router.refresh()
    } catch {
      error(`Couldn't put ${movie.title} back on the list.`, () => putBack(movie))
    }
  }

  return (
    <>
      <Notice notice={notice} onClear={clear} />
      <FilterBar
        search={search}
        onSearchChange={setSearch}
        buttons={buttons}
        activeButton={activeFilter}
        onButtonChange={(v) => setActiveFilter(v as ActiveFilter | null)}
      />

      {filteredMovies.length === 0 ? (
        <Empty title={search || activeFilter ? 'No movies match your filter' : 'Nothing watched yet'}>
          <p>{search || activeFilter ? 'Try clearing the search or filter' : 'Your finished films will appear here'}</p>
        </Empty>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 pt-3 sm:grid-cols-3 lg:grid-cols-4">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} userNames={userNames} seerrUrl={seerrUrl} onPutBack={putBack} />
          ))}
        </div>
      )}
    </>
  )
}
