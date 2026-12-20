import { ChevronRight, Heart } from 'lucide-react'
import { MoviePoster } from './movie-poster'
import { groupOf, whereToWatch } from '@/lib/films'
import { cn, formatRuntime } from '@/lib/utils'
import type { Movie } from '@/types'

const TONE = { ready: 'text-success', coming: 'text-downloading', wanted: 'text-muted-foreground' }

interface MovieRowProps {
  movie: Movie
  serviceIds: number[]
  onOpen: (movie: Movie) => void
}

/** One film, one line of status. Everything you can do with it is one tap away. */
export function MovieRow({ movie, serviceIds, onOpen }: MovieRowProps) {
  return (
    <button type="button" onClick={() => onOpen(movie)} className="flex w-full items-center gap-4 rounded-lg py-2.5 text-left hover:bg-accent">
      <MoviePoster posterUrl={movie.posterUrl} title="" size="sm" />
      <span className="min-w-0 flex-1">
        <span className="block text-base font-bold leading-snug">{movie.title}</span>
        <span className="flex flex-wrap gap-x-2 text-sm text-muted-foreground">
          <span>{movie.year} · {formatRuntime(movie.runtime)}</span>
          {movie.matchedViaSwipe && (
            <span className="inline-flex items-center gap-1 font-bold text-rose">
              <Heart className="h-3.5 w-3.5" aria-hidden="true" /> It&apos;s a match!
            </span>
          )}
        </span>
      </span>
      <span className={cn('max-w-28 text-right text-sm font-medium sm:max-w-none', TONE[groupOf(movie, serviceIds)])}>
        {whereToWatch(movie, serviceIds)}
      </span>
      <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
    </button>
  )
}
