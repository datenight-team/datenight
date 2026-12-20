'use client'
import { useState } from 'react'
import { Handshake, Swords } from 'lucide-react'
import { MoviePoster } from './movie-poster'
import { EditRatingDialog } from './edit-rating-dialog'
import { MovieReviewModal } from './movie-review-modal'
import { USER_KEYS } from '@/lib/user-utils'
import type { Movie, Rating, User } from '@/types'

interface MovieCardProps {
  movie: Movie
  userNames: Record<User, string>
  seerrUrl?: string | null
  onPutBack?: (movie: Movie) => void
}

export function MovieCard({ movie, userNames, seerrUrl, onPutBack }: MovieCardProps) {
  const [ratings, setRatings] = useState<Rating[]>(movie.ratings ?? [])
  const [editing, setEditing] = useState<User | null>(null)
  const [open, setOpen] = useState(false)

  const missing = USER_KEYS.filter((u) => !ratings.some((r) => r.user === u))
  const agreed = missing.length === 0 && ratings[0].rating === ratings[1].rating
  const mine = ratings.find((r) => r.user === editing)

  return (
    <article>
      <button type="button" className="group block w-full text-left" onClick={() => setOpen(true)} aria-label={`View reviews for ${movie.title}`}>
        <span className="block overflow-hidden rounded-xl shadow-md"><MoviePoster posterUrl={movie.posterUrl} title={movie.title} size="lg" /></span>
        <span className="mt-2 block text-base font-bold leading-snug underline-offset-4 group-hover:underline">{movie.title}</span>
        <span className="block text-sm text-muted-foreground">{movie.year}</span>
        {missing.length === 0 ? (
          <span className={`mt-1 flex items-center gap-1.5 text-sm font-bold ${agreed ? 'text-success' : 'text-rose'}`}>
            {agreed ? <Handshake className="h-4 w-4" aria-hidden="true" /> : <Swords className="h-4 w-4" aria-hidden="true" />}
            {agreed ? 'You agreed' : 'You disagreed'}
          </span>
        ) : (
          <span className="mt-1 block text-sm font-medium">
            {missing.length === 2 ? 'No verdicts yet' : `Waiting for ${userNames[missing[0]]}`}
          </span>
        )}
        {movie.matchedViaSwipe && <span className="block text-sm text-muted-foreground">It&apos;s a match!</span>}
      </button>

      <MovieReviewModal
        movie={movie}
        ratings={ratings}
        userNames={userNames}
        seerrUrl={seerrUrl}
        open={open}
        onClose={() => setOpen(false)}
        onEditUser={(user) => { setOpen(false); setEditing(user) }}
        onPutBack={onPutBack && ratings.length === 0 ? () => { setOpen(false); onPutBack(movie) } : undefined}
      />
      {editing && (
        <EditRatingDialog
          key={editing}
          movie={movie}
          user={editing}
          sealed={Boolean(mine) && !mine?.rating}
          existingRating={mine?.rating ?? undefined}
          existingQuote={mine?.quote}
          open
          userNames={userNames}
          onClose={() => setEditing(null)}
          onSaved={(updated) => { setRatings(updated); setEditing(null); setOpen(true) }}
          onDeleted={(updated) => { setRatings(updated); setEditing(null) }}
        />
      )}
    </article>
  )
}
