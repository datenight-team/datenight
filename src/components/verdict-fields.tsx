import { useId } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { ThumbRating } from './thumb-rating'
import type { RatingValue } from '@/types'

interface VerdictFieldsProps {
  rating?: RatingValue
  onRating: (rating: RatingValue) => void
  quote: string
  onQuote: (quote: string) => void
}

export function VerdictFields({ rating, onRating, quote, onQuote }: VerdictFieldsProps) {
  const id = useId()
  return (
    <>
      <fieldset>
        <legend className="mb-2 text-base font-bold">Verdict</legend>
        <ThumbRating value={rating} onChange={onRating} size="lg" />
      </fieldset>
      <div>
        <label htmlFor={id} className="mb-2 block text-base font-bold">
          Critic&apos;s Quote <span className="font-medium text-muted-foreground">(required)</span>
        </label>
        <Textarea id={id} required rows={3} className="resize-none" placeholder="A sentence or two about the film..." value={quote} onChange={(e) => onQuote(e.target.value)} />
      </div>
    </>
  )
}
