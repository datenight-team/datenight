// src/app/watched/page.tsx
import { prisma } from '@/lib/db'
import { getUserNames } from '@/lib/users'
import { getConfig } from '@/lib/config'
import { sealRatings } from '@/lib/ratings'
import { WatchedClient } from '@/components/watched-client'
import type { Movie, Rating } from '@/types'

export const dynamic = 'force-dynamic'

export default async function WatchedPage() {
  const [movies, userNames, config] = await Promise.all([
    prisma.movie.findMany({
      where: { status: 'watched' },
      orderBy: { watchedAt: 'desc' },
      include: { ratings: true },
    }),
    getUserNames(),
    getConfig(),
  ])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-display font-bold text-foreground mb-6">Watched</h1>
      <WatchedClient
        movies={movies.map((m) => ({ ...m, ratings: sealRatings(m.ratings as Rating[]) })) as Movie[]}
        userNames={userNames}
        seerrUrl={config.seerrPublicUrl || null}
      />
    </div>
  )
}
