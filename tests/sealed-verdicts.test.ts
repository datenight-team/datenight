// Blind ratings, undoing "watched" and file cleanup: the server-side promises.
import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('@/lib/db', () => ({
  prisma: {
    movie: { findUnique: vi.fn(), findMany: vi.fn(), update: vi.fn() },
    rating: { create: vi.fn(), findMany: vi.fn(), update: vi.fn(), deleteMany: vi.fn(), count: vi.fn() },
  },
}))
vi.mock('@/lib/config', () => ({
  getConfig: vi.fn().mockResolvedValue({ seerrUrl: 'http://seerr', seerrApiKey: 'k' }),
}))
vi.mock('@/lib/streaming', () => ({ syncMovieProviders: vi.fn() }))

const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

import { prisma } from '@/lib/db'
import { sealRatings } from '@/lib/ratings'
import { POST as RATE, PATCH as RERATE } from '@/app/api/ratings/route'
import { GET as LIST } from '@/app/api/movies/route'
import * as watched from '@/app/api/movies/[id]/watched/route'
import { DELETE as CLEANUP } from '@/app/api/movies/[id]/seerr/route'

const one = { id: 1, movieId: 7, user: 'user1', rating: 'down', quote: 'Secret opinion', submittedAt: new Date() }
const two = { ...one, id: 2, user: 'user2', rating: 'up', quote: 'Loved it' }
const ctx = { params: Promise.resolve({ id: '7' }) }
const req = (method: string, body?: unknown) =>
  new Request('http://localhost/x', { method, body: body ? JSON.stringify(body) : undefined })
const verdict = { movieId: 7, user: 'user1', rating: 'down', quote: 'Secret opinion' }

beforeEach(() => {
  vi.resetAllMocks()
})

describe('sealRatings', () => {
  it('keeps who rated but hides the verdict and quote until both are in', () => {
    const [sealed] = sealRatings([one] as never)
    expect(sealed).toMatchObject({ user: 'user1', rating: null, quote: '' })
  })
  it('opens both once two verdicts exist', () => {
    expect(sealRatings([one, two] as never)).toEqual([one, two])
  })
})

describe('responses never carry a lone verdict', () => {
  it.each([['POST', RATE], ['PATCH', RERATE]] as const)('%s /api/ratings', async (method, handler) => {
    vi.mocked(prisma.rating.findMany).mockResolvedValue([one] as never)
    const text = await (await handler(req(method, verdict))).text()
    expect(text).toContain('user1')
    expect(text).not.toContain('Secret opinion')
    expect(text).not.toContain('"down"')
  })
  it('GET /api/movies', async () => {
    vi.mocked(prisma.movie.findMany).mockResolvedValue([{ id: 7, ratings: [one] }] as never)
    expect(await (await LIST()).text()).not.toContain('Secret opinion')
  })
})

describe('marking watched', () => {
  it('never contacts Seerr', async () => {
    vi.mocked(prisma.movie.findUnique).mockResolvedValue({ id: 7, seerrMediaId: '42' } as never)
    vi.mocked(prisma.movie.update).mockResolvedValue({ id: 7 } as never)
    expect((await watched.POST(req('POST'), ctx)).status).toBe(200)
    expect(mockFetch).not.toHaveBeenCalled()
  })
  it('can be undone before anyone has rated', async () => {
    vi.mocked(prisma.movie.findUnique).mockResolvedValue({ id: 7 } as never)
    vi.mocked(prisma.rating.count).mockResolvedValue(0)
    vi.mocked(prisma.movie.update).mockResolvedValue({ id: 7 } as never)
    expect((await watched.DELETE(req('DELETE'), ctx)).status).toBe(200)
    expect(prisma.movie.update).toHaveBeenCalledWith({
      where: { id: 7 },
      data: { status: 'watchlist', watchedAt: null },
    })
  })
  it('refuses to undo once a verdict exists', async () => {
    vi.mocked(prisma.movie.findUnique).mockResolvedValue({ id: 7 } as never)
    vi.mocked(prisma.rating.count).mockResolvedValue(1)
    expect((await watched.DELETE(req('DELETE'), ctx)).status).toBe(409)
    expect(prisma.movie.update).not.toHaveBeenCalled()
  })
})

describe('file cleanup', () => {
  beforeEach(async () => {
    const { getConfig } = await import('@/lib/config')
    vi.mocked(getConfig).mockResolvedValue({ seerrUrl: 'http://seerr', seerrApiKey: 'k' } as never)
    vi.mocked(prisma.movie.findUnique).mockResolvedValue({ id: 7, tmdbId: 9, seerrMediaId: '42' } as never)
  })
  it('deletes the file, then the Seerr record, then forgets the media id', async () => {
    mockFetch.mockResolvedValue({ ok: true })
    expect(await (await CLEANUP(req('DELETE'), ctx)).json()).toEqual({ ok: true })
    expect(mockFetch.mock.calls.map((c) => c[0])).toEqual([
      'http://seerr/api/v1/media/42/file',
      'http://seerr/api/v1/media/42',
    ])
    expect(prisma.movie.update).toHaveBeenCalledWith({
      where: { id: 7 },
      data: { seerrMediaId: null, seerrStatus: 'deleted' },
    })
  })
  it('reports failure and keeps the record when the file was not deleted', async () => {
    mockFetch.mockResolvedValue({ ok: false, status: 409 })
    expect(await (await CLEANUP(req('DELETE'), ctx)).json()).toEqual({ ok: false })
    expect(mockFetch).toHaveBeenCalledTimes(1)
    expect(prisma.movie.update).not.toHaveBeenCalled()
  })
})
