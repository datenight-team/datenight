// src/components/edit-rating-dialog.tsx
'use client'
import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { VerdictFields } from './verdict-fields'
import type { Movie, User, Rating, RatingValue } from '@/types'

interface EditRatingDialogProps {
  movie: Movie
  user: User
  existingRating?: RatingValue
  existingQuote?: string
  /** A verdict exists but stays hidden until both people have rated. */
  sealed?: boolean
  open: boolean
  onClose: () => void
  onSaved: (updatedRatings: Rating[]) => void
  onDeleted?: (updatedRatings: Rating[]) => void
  userNames: Record<User, string>
}

export function EditRatingDialog({
  movie,
  user,
  existingRating,
  existingQuote = '',
  sealed = false,
  open,
  onClose,
  onSaved,
  onDeleted,
  userNames,
}: EditRatingDialogProps) {
  const [rating, setRating] = useState<RatingValue | undefined>(existingRating)
  const [quote, setQuote] = useState(existingQuote)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const hasRating = Boolean(existingRating) || sealed

  const handleSave = async () => {
    if (!rating || !quote.trim()) return
    setSaving(true)
    setError(null)
    const isNew = !hasRating
    try {
      const res = await fetch('/api/ratings', {
        method: isNew ? 'POST' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ movieId: movie.id, user, rating, quote: quote.trim() }),
      })
      if (res.ok) {
        const data = await res.json()
        onSaved(data.ratings)
      } else {
        setError('Save failed — please try again.')
      }
    } catch {
      setError('Save failed — please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    setError(null)
    try {
      const res = await fetch('/api/ratings', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ movieId: movie.id, user }),
      })
      if (res.ok) {
        onDeleted?.((await res.json()).ratings ?? [])
      } else {
        setError('Delete failed — please try again.')
      }
    } catch {
      setError('Delete failed — please try again.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{movie.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <p className="text-base text-muted-foreground">{userNames[user]}&apos;s verdict{sealed && '. The one you gave is sealed. Anything you save here replaces it.'}</p>
          <VerdictFields rating={rating} onRating={setRating} quote={quote} onQuote={setQuote} />
          {error && <p className="text-base font-medium text-destructive">{error}</p>}
          <Button
            className="w-full"
            onClick={handleSave}
            disabled={saving || !rating || !quote.trim()}
          >
            {saving ? 'Saving…' : hasRating ? 'Save Changes' : 'Submit'}
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </Button>
          {hasRating && !confirmDelete && (
            <Button
              variant="ghost"
              className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => setConfirmDelete(true)}
              disabled={saving}
            >
              Delete Review
            </Button>
          )}
          {hasRating && confirmDelete && (
            <div className="space-y-2 pt-1 border-t border-border">
              <p className="text-xs text-center text-muted-foreground">Are you sure?</p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setConfirmDelete(false)}
                  disabled={deleting}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? 'Deleting…' : 'Yes, delete'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
