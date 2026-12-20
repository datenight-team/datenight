'use client'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { CleanupFile } from './cleanup-file'
import { Faces } from './faces'
import { Verdicts } from './verdicts'
import { USER_KEYS } from '@/lib/user-utils'
import type { Movie, Rating, User } from '@/types'

interface MovieReviewModalProps {
  movie: Movie
  ratings: Rating[]
  userNames: Record<User, string>
  seerrUrl?: string | null
  open: boolean
  onClose: () => void
  onEditUser: (user: User) => void
  onPutBack?: () => void
}

export function MovieReviewModal({ movie, ratings, userNames, seerrUrl, open, onClose, onEditUser, onPutBack }: MovieReviewModalProps) {
  const of = (user: User) => ratings.find((r) => r.user === user)
  const both = ratings.length === 2
  const agreed = both && ratings[0].rating === ratings[1].rating

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose() }}>
      <DialogContent className="max-w-lg" aria-describedby={undefined}>
        <DialogHeader className="text-left">
          <DialogTitle>{movie.title}</DialogTitle>
          <p className="text-base text-muted-foreground">{movie.year}{both && <span> · <span>{agreed ? 'You agreed' : 'You disagreed'}</span></span>}</p>
        </DialogHeader>
        <div className="cut-field -mx-6 overflow-hidden">
          <Faces className="h-44" one={both ? of('user1')?.rating : null} two={both ? of('user2')?.rating : null} />
        </div>
        {ratings.length === 0 ? <p className="text-base text-muted-foreground">No reviews yet</p> : <Verdicts ratings={ratings} userNames={userNames} />}
        <div className="grid gap-3 sm:grid-cols-2">
          {USER_KEYS.map((user) => (
            <Button key={user} variant={of(user) ? 'outline' : 'default'} className="whitespace-normal" onClick={() => onEditUser(user)}>
              {of(user) ? 'Edit' : 'Add'} {userNames[user]}&apos;s review
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 border-t pt-2">
          {movie.seerrMediaId && <CleanupFile movieId={movie.id} />}
          {onPutBack && <button type="button" onClick={onPutBack} className="min-h-11 text-base font-medium underline underline-offset-4">Put back on the list</button>}
          {seerrUrl && <a href={`${seerrUrl}/movie/${movie.tmdbId}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-base font-medium underline underline-offset-4">View in Seerr</a>}
          <Button data-testid="modal-close-btn" variant="ghost" className="ml-auto" onClick={onClose}>Close</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
