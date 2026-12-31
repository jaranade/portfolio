import { allowed, isOwner, ready, remove, show, shown, waiting } from '@/lib/notes'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const no = (status: number) => Response.json({ error: 'no' }, { status, headers: { 'Cache-Control': 'no-store' } })

async function guard(req: Request) {
  if (!ready()) return no(503)
  if (isOwner(req)) return null
  return (await allowed(req, 'key', 20)) ? no(401) : no(429)
}

/** for the owner only: what is waiting, and what is on the hill */
export async function GET(req: Request) {
  const stop = await guard(req)
  if (stop) return stop
  const [w, s] = await Promise.all([waiting(), shown()])
  return Response.json({ waiting: w, shown: s }, { headers: { 'Cache-Control': 'no-store' } })
}

/** show a note to everyone, or take it away */
export async function POST(req: Request) {
  const stop = await guard(req)
  if (stop) return stop
  const { id, act } = (await req.json().catch(() => ({}))) as { id?: string; act?: string }
  if (typeof id !== 'string' || !/^[\w-]{6,24}$/.test(id)) return no(400)
  if (act === 'show') await show(id)
  else if (act === 'remove') await remove(id)
  else return no(400)
  return Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
}
