'use client'
import { useState, useEffect, useCallback } from 'react'
import { Faces } from '@/components/faces'
import { MatchNightCard } from '@/components/match-night-card'
import { Page } from '@/components/page'
import { Empty, Skeleton } from '@/components/states'
import { Button } from '@/components/ui/button'
import { recallUser, remember, send } from '@/lib/api'
import { otherUser, USER_KEYS } from '@/lib/user-utils'
import type { SwipeCandidateRecord, SwipeVote, User } from '@/types'

export default function MatchNightPage() {
  const [userNames, setUserNames] = useState<Record<User, string>>({ user1: 'User 1', user2: 'User 2' })
  const [user, setUser] = useState<User | null>(null)
  const [candidate, setCandidate] = useState<SwipeCandidateRecord | null>(null)
  const [loading, setLoading] = useState(false)
  const [voting, setVoting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadNext = useCallback(async (who: User) => {
    setLoading(true)
    setError(null)
    try {
      setCandidate((await send<{ candidate: SwipeCandidateRecord | null }>(`/api/match-night/next?user=${who}`)).candidate)
    } catch {
      setCandidate(null)
      setError("Couldn't load the next film.")
    } finally {
      setLoading(false)
    }
  }, [])

  const choose = useCallback((who: User) => {
    setUser(who)
    remember('datenight-user', who)
    loadNext(who)
  }, [loadNext])

  useEffect(() => {
    send<Record<User, string>>('/api/user-names').then(setUserNames).catch(() => {})
    const known = recallUser()
    if (known) choose(known)
  }, [choose])

  const vote = async (value: SwipeVote) => {
    if (!user || !candidate) return
    setVoting(true)
    setError(null)
    try {
      await send('/api/match-night/swipe', 'POST', { candidateId: candidate.id, user, vote: value })
    } catch {
      setError("That vote wasn't saved. Try again.")
      setVoting(false)
      return
    }
    await loadNext(user)
    setVoting(false)
  }

  if (!user) {
    return (
      <Page title="Match Night">
        <div className="max-w-xl">
          <div className="cut-field -mx-5 overflow-hidden md:mx-0"><Faces className="h-44" /></div>
          <p className="my-4 text-lg">Vote on films separately. When you both say yes, the film joins your list.</p>
          <div className="grid grid-cols-2 gap-3">
            {USER_KEYS.map((key) => (
              <Button key={key} size="lg" className="px-3" onClick={() => choose(key)}>{userNames[key]}</Button>
            ))}
          </div>
        </div>
      </Page>
    )
  }

  return (
    <Page title="Match Night">
      <p className="-mt-3 mb-3 text-base text-muted-foreground">
        Voting as <strong className="text-foreground">{userNames[user]}</strong>
        <button type="button" onClick={() => choose(otherUser(user))} className="ml-2 min-h-11 px-1 font-bold underline underline-offset-4">
          Switch to {userNames[otherUser(user)]}
        </button>
      </p>
      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-rose-bg px-4 py-3 text-base font-medium text-rose">
          {error}{' '}
          {!candidate && <button type="button" className="min-h-11 font-bold underline underline-offset-4" onClick={() => loadNext(user)}>Load again</button>}
        </p>
      )}
      {loading && !candidate && <><span role="status" className="sr-only">Loading next film…</span><Skeleton className="mx-auto h-[60dvh] max-w-md" /></>}
      {candidate && <MatchNightCard candidate={candidate} voting={voting || loading} onVote={vote} />}
      {!loading && !candidate && !error && (
        <Empty title="You're all caught up!"><p>Check back later for more films to vote on.</p></Empty>
      )}
    </Page>
  )
}
