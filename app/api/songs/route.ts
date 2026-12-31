import { songs } from '@/lib/songs'

/** what the strips of paper say. Asked for again at most every fifteen minutes; if that fails, the last good answer stays. */
export const dynamic = 'force-static'
export const revalidate = 900

export async function GET() {
  return Response.json(await songs())
}
