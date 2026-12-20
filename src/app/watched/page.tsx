// src/app/watched/page.tsx
import { prisma } from '@/lib/db'
import { getUserNames } from '@/lib/users'
import { getConfig } from '@/lib/config'
import { sealRatings } from '@/lib/ratings'
import { Page } from '@/components/page'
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
    <Page title="Watched" aside={`${movies.length} films`}>
      <WatchedClient
        movies={movies.map((m) => ({ ...m, ratings: sealRatings(m.ratings as Rating[]) })) as Movie[]}
        userNames={userNames}
        seerrUrl={config.seerrPublicUrl || null}
      />
    </Page>
  )
}
