// tests/movie-row.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MovieRow } from '@/components/movie-row'
import type { Movie } from '@/types'

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}))

function makeMovie(overrides: Partial<Movie> = {}): Movie {
  return {
    id: 1,
    title: 'Jeanne Dielman',
    year: 1975,
    runtime: 201,
    description: '',
    posterUrl: '',
    imdbId: 'tt0073198',
    tmdbId: 11650,
    criterionUrl: null,
    imdbUrl: null,
    sortOrder: 1,
    status: 'watchlist',
    seerrRequestId: null,
    seerrMediaId: null,
    seerrStatus: 'not_requested',
    watchedAt: null,
    createdAt: new Date().toISOString(),
    streamingLastChecked: new Date().toISOString(),
    streamingLink: null,
    matchedViaSwipe: false,
    ratings: [],
    streamingProviders: [],
    ...overrides,
  }
}

const netflix = [{ id: 99, movieId: 1, providerId: 8, providerName: 'Netflix' }]
const row = (overrides: Partial<Movie> = {}, serviceIds: number[] = []) => {
  const onOpen = vi.fn()
  render(<MovieRow movie={makeMovie(overrides)} serviceIds={serviceIds} onOpen={onOpen} />)
  return onOpen
}

describe('MovieRow', () => {
  it.each([
    ['not_requested', 'Not downloaded'],
    ['pending', 'Download queued'],
    ['processing', 'Downloading'],
    ['available', 'Ready on Plex'],
    ['deleted', 'File deleted'],
  ] as const)('says %s in plain words', (seerrStatus, label) => {
    row({ seerrStatus })
    expect(screen.getByText(label)).toBeInTheDocument()
  })

  it('names a streaming service only when you subscribe to it', () => {
    row({ streamingProviders: netflix }, [8])
    expect(screen.getByText('Netflix')).toBeInTheDocument()
  })

  it('ignores services you do not have', () => {
    row({ streamingProviders: netflix }, [9])
    expect(screen.queryByText('Netflix')).not.toBeInTheDocument()
  })

  it('opens the film from anywhere on the row', () => {
    const onOpen = row()
    fireEvent.click(screen.getByRole('button', { name: /jeanne dielman/i }))
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: 1 }))
  })

  it('shows the match badge only for mutual picks', () => {
    row({ matchedViaSwipe: true })
    expect(screen.getByText(/it's a match/i)).toBeInTheDocument()
  })

  it('does not show the match badge for other films', () => {
    row()
    expect(screen.queryByText(/it's a match/i)).not.toBeInTheDocument()
  })
})
