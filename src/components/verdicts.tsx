import { ThumbRating } from './thumb-rating'
import { USER_KEYS } from '@/lib/user-utils'
import type { Rating, User } from '@/types'

/** Both people, same size, same weight. A lone verdict stays sealed. */
export function Verdicts({ ratings, userNames }: { ratings: Rating[]; userNames: Record<User, string> }) {
  const open = ratings.length === 2
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {USER_KEYS.map((user) => {
        const r = ratings.find((x) => x.user === user)
        return (
          <div key={user}>
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-lg font-bold">{userNames[user]}</span>
              {open && r?.rating && <ThumbRating value={r.rating} readonly size="md" />}
            </div>
            {open && r ? (
              <p className="text-base italic leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
            ) : (
              <p className="text-base text-muted-foreground">{r ? 'Sealed until you\u2019ve both rated' : 'No review yet'}</p>
            )}
          </div>
        )
      })}
    </div>
  )
}
