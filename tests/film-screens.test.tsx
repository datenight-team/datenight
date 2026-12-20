// Tonight and the Watch List: choosing a film, and being told when something fails.
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import TonightPage from '@/app/tonight/page'
import WatchlistPage from '@/app/watchlist/page'
import type { Movie } from '@/types'

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}))

const film = (id: number, title: string, over: Partial<Movie> = {}) =>
  ({
    id, title, year: 1950, runtime: 90, description: '', posterUrl: '', imdbId: `tt${id}`, tmdbId: id, sortOrder: id,
    status: 'watchlist', seerrStatus: 'not_requested', seerrMediaId: null, matchedViaSwipe: false,
    streamingProviders: [], streamingLink: null, ratings: [], createdAt: '2026-01-01', ...over,
  }) as unknown as Movie

const films = [
  film(1, 'Not Here Yet'),
  film(2, 'On Plex', { seerrStatus: 'available', seerrMediaId: '42' }),
  film(3, 'Both Said Yes', { seerrStatus: 'available', matchedViaSwipe: true }),
  film(4, 'On Criterion', { streamingProviders: [{ id: 1, movieId: 4, providerId: 258, providerName: 'Criterion Channel' }] }),
]
let list: Movie[]
let writes: { url: string; method: string; ok: boolean; body: unknown }[]
const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

beforeEach(() => {
  localStorage.clear()
  list = films
  writes = []
  mockFetch.mockReset()
  mockFetch.mockImplementation(async (url: string, init?: RequestInit) => {
    if (init?.method) {
      const w = writes.find((x) => x.url === url && x.method === init.method)
      return { ok: w?.ok ?? true, json: async () => w?.body ?? {} }
    }
    if (url === '/api/movies') return { ok: true, json: async () => list }
    if (url === '/api/user-names') return { ok: true, json: async () => ({ user1: 'Alice', user2: 'Bob' }) }
    return { ok: true, json: async () => ({ seerrUrl: null, streamingServices: '[258]' }) }
  })
})

describe('Tonight', () => {
  it('leads with a film you both chose, and lists only films you can watch now', async () => {
    render(<TonightPage />)
    expect(await screen.findByRole('heading', { level: 2, name: 'Both Said Yes' })).toBeInTheDocument()
    expect(screen.getByText('3 ready to watch')).toBeInTheDocument()
    expect(screen.getByText('On Criterion')).toBeInTheDocument()
    expect(screen.queryByText('Not Here Yet')).not.toBeInTheDocument()
  })

  it('passes to the next film, then remembers the one you pick', async () => {
    const { unmount } = render(<TonightPage />)
    fireEvent.click(await screen.findByRole('button', { name: 'Not tonight' }))
    expect(screen.getByRole('heading', { level: 2, name: 'On Plex' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Watch this tonight' }))
    expect(screen.getByRole('button', { name: 'We watched it' })).toBeInTheDocument()
    unmount()
    render(<TonightPage />)
    expect(await screen.findByRole('button', { name: 'We watched it' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'On Plex' })).toBeInTheDocument()
  })

  it('marks a film that became ready since your last visit', async () => {
    localStorage.setItem('datenight-ready-seen', '2,3')
    render(<TonightPage />)
    expect(await screen.findByRole('button', { name: /on criterion.*just ready/i })).toBeInTheDocument()
    expect(screen.getAllByText('Just ready')).toHaveLength(1)
  })

  it('explains itself when nothing is ready', async () => {
    list = [films[0]]
    render(<TonightPage />)
    expect(await screen.findByText('Nothing is ready yet')).toBeInTheDocument()
  })

  it('offers a retry when films cannot be loaded', async () => {
    mockFetch.mockResolvedValue({ ok: false, json: async () => ({}) })
    render(<TonightPage />)
    expect(await screen.findByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })
})

describe('Watch List', () => {
  const openFilm = async (name: RegExp) => fireEvent.click(await screen.findByRole('button', { name }))

  it('keeps the film when its file could not be deleted', async () => {
    writes = [{ url: '/api/movies/2/seerr', method: 'DELETE', ok: true, body: { ok: false } }]
    render(<WatchlistPage />)
    await openFilm(/^on plex/i)
    fireEvent.click(screen.getByRole('button', { name: /remove from list/i }))
    fireEvent.click(screen.getByRole('button', { name: /delete the file/i }))
    expect(await screen.findByText(/couldn't delete the file/i)).toBeInTheDocument()
    expect(mockFetch).not.toHaveBeenCalledWith('/api/movies/2', { method: 'DELETE' })
  })

  it('says so when a download request fails', async () => {
    writes = [{ url: '/api/movies/1/download', method: 'POST', ok: false, body: {} }]
    render(<WatchlistPage />)
    await openFilm(/not here yet/i)
    fireEvent.click(screen.getByRole('button', { name: /download now/i }))
    expect(await screen.findByText(/couldn't request not here yet/i)).toBeInTheDocument()
  })

  it('moves a film to the top, and puts it back if that fails', async () => {
    writes = [{ url: '/api/movies/4/reorder', method: 'PATCH', ok: false, body: {} }]
    render(<WatchlistPage />)
    await openFilm(/on criterion/i)
    expect(screen.getByText('Number 4 of 4')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Move to top' }))
    expect(await screen.findByText("Couldn't move On Criterion.")).toBeInTheDocument()
    expect(screen.getByText('Number 4 of 4')).toBeInTheDocument()
  })

  it('offers Undo after marking watched without a verdict', async () => {
    render(<WatchlistPage />)
    await openFilm(/^on plex/i)
    fireEvent.click(screen.getByRole('button', { name: 'Mark Watched' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Alice' }))
    await screen.findByText(/Alice's verdict/)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Undo' }))
    await waitFor(() => expect(mockFetch).toHaveBeenCalledWith('/api/movies/2/watched', { method: 'DELETE' }))
  })
})
