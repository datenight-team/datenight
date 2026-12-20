// src/app/api/movies/[id]/seerr/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { deleteMedia, deleteMediaFile } from '@/lib/seerr'

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await params
  const id = parseInt(rawId, 10)
  const movie = await prisma.movie.findUnique({ where: { id } })
  if (!movie) return NextResponse.json({ error: 'not found' }, { status: 404 })
  if (!movie.seerrMediaId) return NextResponse.json({ error: 'no seerr media id' }, { status: 400 })

  // Keep Seerr's record if the file is still there, so cleanup can be retried.
  const mediaId = parseInt(movie.seerrMediaId, 10)
  const ok = (await deleteMediaFile(mediaId)) && (await deleteMedia(mediaId))
  if (ok) {
    await prisma.movie.update({
      where: { id },
      data: { seerrMediaId: null, seerrStatus: 'deleted' },
    })
  }
  return NextResponse.json({ ok })
}
