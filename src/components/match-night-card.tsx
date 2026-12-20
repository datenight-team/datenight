'use client'
import { ThumbsUp, ThumbsDown } from 'lucide-react'
import { MoviePoster } from './movie-poster'
import { Button } from '@/components/ui/button'
import { formatRuntime } from '@/lib/utils'
import type { SwipeCandidateRecord, SwipeVote } from '@/types'

interface MatchNightCardProps {
  candidate: SwipeCandidateRecord
  voting: boolean
  onVote: (vote: SwipeVote) => void
}

export function MatchNightCard({ candidate, voting, onVote }: MatchNightCardProps) {
  return (
    <article className="grid gap-x-10 md:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="mx-auto w-[min(100%,25dvh)] overflow-hidden rounded-xl shadow-lg md:w-full">
        <MoviePoster posterUrl={candidate.posterUrl} title={candidate.title} size="lg" />
      </div>
      <div className="flex flex-col pt-4">
        <h2 className="font-display text-3xl leading-none md:text-4xl">{candidate.title}</h2>
        <p className="mt-2 text-base font-medium text-muted-foreground">
          <span>{candidate.year}</span>{candidate.runtime > 0 && <span> · {formatRuntime(candidate.runtime)}</span>}
        </p>
        <p className="mt-2 max-w-prose text-base leading-relaxed">{candidate.description}</p>
        {/* Always in thumb reach, however long the description is. */}
        <div className="sticky bottom-0 mt-4 grid grid-cols-2 gap-3 bg-background py-3">
          <Button size="lg" disabled={voting} onClick={() => onVote('down')} aria-label="Thumbs down, not for me" className="bg-rose-bg text-rose hover:bg-rose-bg/80">
            <ThumbsDown className="!size-6" aria-hidden="true" /> Not for me
          </Button>
          <Button size="lg" disabled={voting} onClick={() => onVote('up')} aria-label="Thumbs up, I'd watch it" className="bg-success-bg text-success hover:bg-success-bg/80">
            <ThumbsUp className="!size-6" aria-hidden="true" /> I&apos;d watch it
          </Button>
        </div>
      </div>
    </article>
  )
}
