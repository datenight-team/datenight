// tests/rating-dialog.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { RatingDialog } from '@/components/rating-dialog'
import type { Movie, User } from '@/types'

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}))

const mockFetch = vi.fn()
vi.stubGlobal('fetch', mockFetch)

const userNames: Record<User, string> = { user1: 'Alice', user2: 'Bob' }

const movie: Movie = {
  id: 1,
  title: 'Beau Travail',
  year: 1999,
  runtime: 93,
  description: '',
  posterUrl: '',
  imdbId: 'tt0165227',
  tmdbId: 10066,
  criterionUrl: null,
  imdbUrl: null,
  sortOrder: 1,
  status: 'watchlist',
  seerrRequestId: null,
  seerrMediaId: null,
  seerrStatus: 'not_requested',
  watchedAt: null,
  createdAt: new Date().toISOString(),
  streamingLastChecked: null,
  streamingLink: null,
  ratings: [],
  streamingProviders: [],
}

async function advanceToFormStep() {
  mockFetch.mockResolvedValue({ ok: true, json: async () => ({}) })
  fireEvent.click(screen.getByText('Alice'))
  await waitFor(() => expect(screen.getByText(/Alice's verdict/)).toBeInTheDocument())
}

describe('RatingDialog required field indication', () => {
  beforeEach(() => {
    mockFetch.mockReset()
    render(
      <RatingDialog
        movie={movie}
        open={true}
        userNames={userNames}
        onClose={vi.fn()}
      />
    )
  })

  it('labels the quote field and says it is required', async () => {
    await advanceToFormStep()
    expect(screen.getByRole('textbox', { name: /critic's quote.*required/i })).toBeRequired()
  })

  it('disables Submit when neither verdict nor quote is filled', async () => {
    await advanceToFormStep()
    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled()
  })

  it('keeps Submit disabled when only quote is filled', async () => {
    await advanceToFormStep()
    fireEvent.change(screen.getByPlaceholderText(/a sentence or two/i), {
      target: { value: 'A great film.' },
    })
    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled()
  })

  it('enables Submit when both verdict and quote are filled', async () => {
    await advanceToFormStep()
    fireEvent.click(screen.getByLabelText(/thumbs up/i))
    fireEvent.change(screen.getByPlaceholderText(/a sentence or two/i), {
      target: { value: 'Magnificent.' },
    })
    expect(screen.getByRole('button', { name: /submit/i })).not.toBeDisabled()
  })
})

describe('RatingDialog flow', () => {
  const onClose = vi.fn()
  const sealed = { complete: false, ratings: [{ user: 'user1', rating: null, quote: '' }] }
  const complete = {
    complete: true,
    ratings: [{ user: 'user1', rating: 'up', quote: 'Magnificent.' }, { user: 'user2', rating: 'down', quote: 'Slow.' }],
  }
  const answer = (body: unknown, ok = true) => ({ ok, json: async () => body })
  const fill = (quote: string) => {
    fireEvent.click(screen.getByLabelText(/thumbs up/i))
    fireEvent.change(screen.getByRole('textbox'), { target: { value: quote } })
    fireEvent.click(screen.getByRole('button', { name: /submit/i }))
  }

  beforeEach(() => {
    mockFetch.mockReset()
    onClose.mockReset()
    localStorage.clear()
    render(<RatingDialog movie={movie} open userNames={userNames} onClose={onClose} />)
  })

  it('keeps the reveal on screen until someone closes it', async () => {
    mockFetch.mockResolvedValueOnce(answer({})).mockResolvedValueOnce(answer(sealed)).mockResolvedValueOnce(answer(complete))
    fireEvent.click(screen.getByText('Alice'))
    await screen.findByText(/Alice's verdict/)
    fill('Magnificent.')
    fireEvent.click(await screen.findByRole('button', { name: /i'm bob/i }))
    await screen.findByText(/Bob's verdict/)
    expect(screen.getByRole('textbox')).toHaveValue('')
    fill('Slow.')
    expect(await screen.findByText('You disagreed!')).toBeInTheDocument()
    expect(screen.getByText(/Magnificent/)).toBeInTheDocument()
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Done' }))
    expect(onClose).toHaveBeenCalledWith('rated')
  })

  it('stays put and says so when the film could not be marked watched', async () => {
    mockFetch.mockResolvedValue(answer({}, false))
    fireEvent.click(screen.getByText('Alice'))
    expect(await screen.findByRole('alert')).toHaveTextContent(/couldn't mark/i)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledWith('unmarked')
  })

  it('keeps what you wrote when saving fails', async () => {
    mockFetch.mockResolvedValueOnce(answer({})).mockResolvedValueOnce(answer({}, false))
    fireEvent.click(screen.getByText('Alice'))
    await screen.findByText(/Alice's verdict/)
    fill('Magnificent.')
    expect(await screen.findByRole('alert')).toHaveTextContent(/wasn't saved/i)
    expect(screen.getByRole('textbox')).toHaveValue('Magnificent.')
  })

  it('reports a film marked watched but never rated, so it can be undone', async () => {
    mockFetch.mockResolvedValue(answer({}))
    fireEvent.click(screen.getByText('Alice'))
    await screen.findByText(/Alice's verdict/)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledWith('marked')
  })
})
