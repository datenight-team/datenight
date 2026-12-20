// Client helpers: a failed request throws, so a failure can never look like success.
import type { User } from '@/types'

export async function send<T = unknown>(url: string, method = 'GET', body?: unknown): Promise<T> {
  const json = body === undefined ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
  const res = await (method === 'GET' ? fetch(url) : fetch(url, { method, ...json }))
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error((data as { error?: string } | null)?.error ?? 'Request failed')
  return data as T
}

/** Remember small choices on this device. Storage can be blocked, so never rely on it. */
export function recall(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function remember(key: string, value: string | null): void {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {}
}

export function recallUser(): User | null {
  const value = recall('datenight-user')
  return value === 'user1' || value === 'user2' ? value : null
}
