// src/app/api/movies/[id]/watched/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await params
  const id = parseInt(rawId, 10)
  const movie = await prisma.movie.findUnique({ where: { id } })
  if (!movie) return NextResponse.json({ error: 'not found' }, { status: 404 })

  const updated = await prisma.movie.update({
    where: { id },
    data: { status: 'watched', watchedAt: new Date() },
  })

  return NextResponse.json(updated)
}

/** Undo "watched". Only possible before anyone has rated. */
export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await params
  const id = parseInt(rawId, 10)
  const movie = await prisma.movie.findUnique({ where: { id } })
  if (!movie) return NextResponse.json({ error: 'not found' }, { status: 404 })
  if ((await prisma.rating.count({ where: { movieId: id } })) > 0) {
    return NextResponse.json({ error: 'already rated' }, { status: 409 })
  }

  const updated = await prisma.movie.update({
    where: { id },
    data: { status: 'watchlist', watchedAt: null },
  })
  return NextResponse.json(updated)
}
