// Pure, client-safe helpers for blind ratings. No DB imports.

type Sealed<T> = Omit<T, 'rating'> & { rating: (T extends { rating: infer R } ? R : never) | null }

/** Until both people have rated, say who has rated but not what they said. */
export function sealRatings<T extends { rating: string | null; quote: string }>(ratings: T[]): Sealed<T>[] {
  return ratings.length >= 2
    ? (ratings as Sealed<T>[])
    : ratings.map((r) => ({ ...r, rating: null, quote: '' }))
}
