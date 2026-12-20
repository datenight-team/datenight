// What can be watched now, and how to say so in plain words.
import type { Movie, SeerrStatus, StreamingProvider } from '@/types'

export type FilmGroup = 'ready' | 'coming' | 'wanted'

export const STATUS_LABEL: Record<SeerrStatus, string> = {
  available: 'Ready on Plex',
  processing: 'Downloading',
  pending: 'Download queued',
  not_requested: 'Not downloaded',
  deleted: 'File deleted',
}

export function myProviders(movie: Movie, serviceIds: number[]): StreamingProvider[] {
  return (movie.streamingProviders ?? []).filter((p) => serviceIds.includes(p.providerId))
}

export function groupOf(movie: Movie, serviceIds: number[]): FilmGroup {
  if (movie.seerrStatus === 'available' || myProviders(movie, serviceIds).length > 0) return 'ready'
  return movie.seerrStatus === 'processing' || movie.seerrStatus === 'pending' ? 'coming' : 'wanted'
}

export function whereToWatch(movie: Movie, serviceIds: number[]): string {
  if (movie.seerrStatus === 'available') return STATUS_LABEL.available
  return myProviders(movie, serviceIds)[0]?.providerName ?? STATUS_LABEL[movie.seerrStatus]
}

/** Films ready now: mutual picks first, then the list's own order. */
export function readyFilms(movies: Movie[], serviceIds: number[]): Movie[] {
  return movies
    .filter((m) => groupOf(m, serviceIds) === 'ready')
    .sort((a, b) => Number(b.matchedViaSwipe) - Number(a.matchedViaSwipe) || a.sortOrder - b.sortOrder)
}
