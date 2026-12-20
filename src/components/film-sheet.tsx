'use client'
import { useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpToLine, Download, ExternalLink, Trash2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { MoviePoster } from './movie-poster'
import { myProviders, STATUS_LABEL } from '@/lib/films'
import { formatRuntime } from '@/lib/utils'
import type { Movie } from '@/types'

interface FilmSheetProps {
  movie: Movie
  serviceIds: number[]
  seerrUrl: string | null
  /** Place in the whole list, counted from 0. */
  index: number
  total: number
  onClose: () => void
  onWatched: () => void
  onDownload: () => void
  onMove: (index: number) => void
  onRemove: (deleteFile: boolean) => void
}

export function FilmSheet({ movie, serviceIds, seerrUrl, index, total, onClose, onWatched, onDownload, onMove, onRemove }: FilmSheetProps) {
  const [removing, setRemoving] = useState(false)
  const providers = myProviders(movie, serviceIds)
  const canDownload = movie.seerrStatus === 'not_requested' || movie.seerrStatus === 'pending' || movie.seerrStatus === 'deleted'

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg" aria-describedby={undefined}>
        <DialogHeader className="flex-row gap-4 space-y-0 text-left">
          <MoviePoster posterUrl={movie.posterUrl} title={movie.title} size="md" />
          <div className="min-w-0">
            <DialogTitle>{movie.title}</DialogTitle>
            <p className="mt-1 text-base text-muted-foreground">{movie.year} · {formatRuntime(movie.runtime)}</p>
            <p className="text-base font-medium">{STATUS_LABEL[movie.seerrStatus]}</p>
            {providers.length > 0 && <p className="text-base font-medium">On {providers.map((p) => p.providerName).join(', ')}</p>}
            {providers.length === 0 && movie.streamingLastChecked == null && (
              <p className="text-sm text-muted-foreground">Streaming not checked yet</p>
            )}
          </div>
        </DialogHeader>
        {movie.description && <p className="line-clamp-5 text-base leading-relaxed">{movie.description}</p>}

        {removing ? (
          <div className="space-y-3">
            <p className="text-base font-bold">Remove {movie.title} from the list?</p>
            <Button variant="destructive" className="w-full" onClick={() => onRemove(false)}>Remove from the list</Button>
            {movie.seerrMediaId && (
              <Button variant="outline" className="w-full border-destructive text-destructive" onClick={() => onRemove(true)}>
                Remove it and delete the file from Plex
              </Button>
            )}
            <Button variant="ghost" className="w-full" onClick={() => setRemoving(false)}>Keep it</Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button className="flex-1" onClick={onWatched}>Mark Watched</Button>
              {providers.length > 0 && movie.streamingLink && (
                <Button asChild variant="outline" className="flex-1">
                  <a href={movie.streamingLink} target="_blank" rel="noopener noreferrer">
                    Watch now <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
              )}
              {canDownload && (
                <Button variant="outline" className="flex-1" onClick={onDownload}><Download aria-hidden="true" /> Download now</Button>
              )}
            </div>
            <fieldset className="flex flex-wrap items-center gap-1 border-t pt-3">
              <legend className="sr-only">Place in the list</legend>
              <span className="mr-auto text-base text-muted-foreground">Number {index + 1} of {total}</span>
              <Button variant="ghost" size="icon" disabled={index === 0} onClick={() => onMove(0)} aria-label="Move to top"><ArrowUpToLine aria-hidden="true" /></Button>
              <Button variant="ghost" size="icon" disabled={index === 0} onClick={() => onMove(index - 1)} aria-label="Move up"><ArrowUp aria-hidden="true" /></Button>
              <Button variant="ghost" size="icon" disabled={index === total - 1} onClick={() => onMove(index + 1)} aria-label="Move down"><ArrowDown aria-hidden="true" /></Button>
            </fieldset>
            <div className="flex flex-wrap justify-between gap-x-4 border-t pt-2">
              {seerrUrl && (
                <a href={`${seerrUrl}/movie/${movie.tmdbId}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium underline underline-offset-4">
                  View in Seerr <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <button type="button" onClick={() => setRemoving(true)} className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-destructive">
                <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove from list
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
