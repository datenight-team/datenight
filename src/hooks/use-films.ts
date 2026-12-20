'use client'
import { useCallback, useEffect, useState } from 'react'
import { send } from '@/lib/api'
import type { Movie, User } from '@/types'

/** The watchlist plus the settings every film screen needs. */
export function useFilms() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [userNames, setUserNames] = useState<Record<User, string>>({ user1: 'User 1', user2: 'User 2' })
  const [seerrUrl, setSeerrUrl] = useState<string | null>(null)
  const [serviceIds, setServiceIds] = useState<number[]>([])
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')

  const refresh = useCallback(async () => setMovies(await send<Movie[]>('/api/movies')), [])

  const load = useCallback(async () => {
    try {
      const [films, names, config] = await Promise.all([
        send<Movie[]>('/api/movies'),
        send<Record<User, string>>('/api/user-names'),
        send<{ seerrUrl: string | null; streamingServices: string }>('/api/config'),
      ])
      setMovies(films)
      setUserNames(names)
      setSeerrUrl(config.seerrUrl ?? null)
      try {
        setServiceIds(JSON.parse(config.streamingServices || '[]'))
      } catch {
        setServiceIds([])
      }
      setState('ready')
    } catch {
      setState('error')
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  useEffect(() => {
    const onRefreshed = () => void refresh().catch(() => {})
    window.addEventListener('streaming-refreshed', onRefreshed)
    return () => window.removeEventListener('streaming-refreshed', onRefreshed)
  }, [refresh])

  return { movies, setMovies, userNames, seerrUrl, serviceIds, state, load, refresh }
}
