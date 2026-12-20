'use client'
import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Faces } from './faces'
import { VerdictFields } from './verdict-fields'
import { Verdicts } from './verdicts'
import { recallUser, remember, send } from '@/lib/api'
import { otherUser, USER_KEYS } from '@/lib/user-utils'
import type { Movie, User, Rating, RatingValue } from '@/types'

type Step = 'who' | 'form' | 'waiting' | 'reveal'

interface RatingDialogProps {
  movie: Movie
  open: boolean
  userNames: Record<User, string>
  /** Closes only when someone asks: the reveal must never disappear by itself. */
  onClose: (outcome: 'unmarked' | 'marked' | 'rated') => void
}

export function RatingDialog({ movie, open, onClose, userNames }: RatingDialogProps) {
  const [step, setStep] = useState<Step>('who')
  const [marked, setMarked] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [rating, setRating] = useState<RatingValue | undefined>()
  const [quote, setQuote] = useState('')
  const [ratings, setRatings] = useState<Rating[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const order = recallUser() === 'user2' ? [...USER_KEYS].reverse() : USER_KEYS
  const close = () => onClose(ratings.length > 0 ? 'rated' : marked ? 'marked' : 'unmarked')

  const start = async (next: User) => {
    setError(null)
    if (!marked) {
      setBusy(true)
      try {
        await send(`/api/movies/${movie.id}/watched`, 'POST')
        setMarked(true)
        remember('datenight-user', next)
      } catch {
        setError(`Couldn't mark ${movie.title} as watched. Try again.`)
        return
      } finally {
        setBusy(false)
      }
    }
    setUser(next)
    setRating(undefined)
    setQuote('')
    setStep('form')
  }

  const submit = async () => {
    if (!user || !rating || !quote.trim()) return
    setError(null)
    setBusy(true)
    try {
      const data = await send<{ complete: boolean; ratings: Rating[] }>('/api/ratings', 'POST', {
        movieId: movie.id, user, rating, quote,
      })
      setRatings(data.ratings)
      setStep(data.complete ? 'reveal' : 'waiting')
    } catch {
      setError("Your verdict wasn't saved. It's still here, so try again.")
    } finally {
      setBusy(false)
    }
  }

  const verdict = (u: User) => ratings.find((r) => r.user === u)?.rating
  const other = user ? otherUser(user) : null
  const agreed = verdict('user1') === verdict('user2')

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent className={step === 'reveal' ? 'max-w-lg' : 'max-w-md'} aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{step === 'reveal' ? (agreed ? 'You agreed!' : 'You disagreed!') : movie.title}</DialogTitle>
        </DialogHeader>

        {step === 'who' && (
          <div className="space-y-3">
            <p className="text-base text-muted-foreground">
              Who&apos;s giving a verdict first? This also moves the film to Watched. The file stays on Plex.
            </p>
            {order.map((u) => (
              <Button key={u} size="lg" className="w-full" disabled={busy} onClick={() => start(u)}>
                {userNames[u]}
              </Button>
            ))}
          </div>
        )}

        {step === 'form' && user && (
          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); submit() }}>
            <p className="text-base text-muted-foreground">
              {userNames[user]}&apos;s verdict. It stays sealed until you&apos;ve both rated.
            </p>
            <VerdictFields rating={rating} onRating={setRating} quote={quote} onQuote={setQuote} />
            <Button type="submit" size="lg" className="w-full" disabled={busy || !rating || !quote.trim()}>
              {busy ? 'Sealing…' : 'Submit verdict'}
            </Button>
          </form>
        )}

        {step === 'waiting' && user && other && (
          <div className="space-y-4">
            <div className="cut-field -mx-6 overflow-hidden"><Faces className="h-40" /></div>
            <p className="text-base">
              {userNames[user]}&apos;s verdict is sealed. Pass the phone to <strong>{userNames[other]}</strong>.
            </p>
            <Button size="lg" className="w-full" onClick={() => start(other)}>I&apos;m {userNames[other]}</Button>
            <Button variant="outline" className="w-full" onClick={close}>Finish later in Watched</Button>
          </div>
        )}

        {step === 'reveal' && (
          <div className="space-y-5">
            <div className="cut-field -mx-6 overflow-hidden">
              <Faces className="h-52" one={verdict('user1')} two={verdict('user2')} />
            </div>
            <p className="text-base text-muted-foreground">{movie.title}</p>
            <Verdicts ratings={ratings} userNames={userNames} />
            <Button size="lg" className="w-full" onClick={close}>Done</Button>
          </div>
        )}

        {error && <p role="alert" className="text-base font-medium text-destructive">{error}</p>}
      </DialogContent>
    </Dialog>
  )
}
