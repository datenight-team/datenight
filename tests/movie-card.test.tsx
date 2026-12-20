// tests/movie-card.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MovieCard } from '@/components/movie-card'
import type { Movie, User } from '@/types'

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}))

const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

const userNames: Record<User, string> = { user1: 'Alice', user2: 'Bob' }

function makeMovie(overrides: Partial<Movie> = {}): Movie {
  return {
    id: 1,
    title: 'Seven Samurai',
    year: 1954,
    runtime: 207,
    description: '',
    posterUrl: '',
    imdbId: 'tt0047478',
    tmdbId: 345911,
    criterionUrl: null,
    imdbUrl: null,
    sortOrder: 1,
    status: 'watched',
    seerrRequestId: null,
    seerrMediaId: null,
    seerrStatus: 'available',
    watchedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    ratings: [],
    ...overrides,
  }
}

const both = [
  { id: 1, movieId: 1, user: 'user1' as const, rating: 'up' as const, quote: 'Great film', submittedAt: '2026-01-01' },
  { id: 2, movieId: 1, user: 'user2' as const, rating: 'down' as const, quote: 'Not for me', submittedAt: '2026-01-01' },
]
const openCard = (overrides: Partial<Movie> = {}) => {
  render(<MovieCard movie={makeMovie(overrides)} userNames={userNames} />)
  fireEvent.click(screen.getByRole('button', { name: /view reviews/i }))
}
const reply = (ok: boolean) => ({ ok: true, json: async () => ({ ok }) })

describe('MovieCard file cleanup', () => {
  beforeEach(() => mockFetch.mockReset())

  it('is not offered when there is no file to delete', () => {
    openCard()
    expect(screen.queryByText(/clean up/i)).not.toBeInTheDocument()
  })

  it('asks before deleting anything', () => {
    openCard({ seerrMediaId: '42' })
    fireEvent.click(screen.getByText(/clean up/i))
    expect(mockFetch).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: /keep it/i }))
    expect(mockFetch).not.toHaveBeenCalled()
  })

  it('reports a failure, then succeeds on retry', async () => {
    mockFetch.mockResolvedValueOnce(reply(false)).mockResolvedValueOnce(reply(true))
    openCard({ seerrMediaId: '42' })
    fireEvent.click(screen.getByText(/clean up/i))
    fireEvent.click(screen.getByRole('button', { name: /delete the file/i }))
    expect(await screen.findByText(/wasn't deleted/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /try again/i }))
    expect(await screen.findByText(/file deleted/i)).toBeInTheDocument()
    expect(mockFetch).toHaveBeenCalledWith('/api/movies/1/seerr', { method: 'DELETE' })
  })
})

describe('MovieCard verdicts', () => {
  it('says who is missing without showing what the other said', () => {
    render(<MovieCard movie={makeMovie({ ratings: [both[0]] })} userNames={userNames} />)
    expect(screen.getByText('Waiting for Bob')).toBeInTheDocument()
    expect(screen.queryByText(/Great film/)).not.toBeInTheDocument()
  })

  it('opens the edit dialog from the review window', async () => {
    openCard({ ratings: both })
    fireEvent.click(screen.getByRole('button', { name: /edit alice/i }))
    await waitFor(() => expect(screen.getByText("Alice's verdict")).toBeInTheDocument())
    expect(screen.getByRole('textbox')).toHaveValue('Great film')
  })
})

describe('MovieCard match badge', () => {
  beforeEach(() => mockFetch.mockReset())

  it('shows the match badge when matchedViaSwipe is true', () => {
    render(<MovieCard movie={makeMovie({ matchedViaSwipe: true })} userNames={userNames} />)
    expect(screen.getByText(/it's a match/i)).toBeInTheDocument()
  })

  it('does not show the match badge for regularly-added movies', () => {
    render(<MovieCard movie={makeMovie({ matchedViaSwipe: false })} userNames={userNames} />)
    expect(screen.queryByText(/it's a match/i)).not.toBeInTheDocument()
  })
})
