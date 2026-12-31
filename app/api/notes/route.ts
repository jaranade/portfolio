import { add, allowed, ready, shown } from '@/lib/notes'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const clean = (x: unknown, max: number) =>
  typeof x === 'string' ? x.normalize('NFC').replace(/[\p{Cc}\p{Cf}\p{Co}]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : ''

/** the notes everyone may see */
export async function GET() {
  if (!ready()) return Response.json({ on: false, notes: [] })
  try {
    const notes = (await shown()).slice(0, 32)
    return Response.json({ on: true, notes }, { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=300' } })
  } catch {
    return Response.json({ on: false, notes: [] }, { status: 502 })
  }
}

/** a new note. It waits until it has been read. */
export async function POST(req: Request) {
  if (!ready()) return Response.json({ error: 'off' }, { status: 503 })
  const site = req.headers.get('origin')
  if (site && site.replace(/^https?:\/\//, '') !== req.headers.get('host')) return Response.json({ error: 'origin' }, { status: 403 })
  const raw = await req.text()
  if (raw.length > 4000) return Response.json({ error: 'long' }, { status: 413 })
  let b: any
  try {
    b = JSON.parse(raw)
  } catch {
    return Response.json({ error: 'form' }, { status: 400 })
  }
  const t = clean(b?.t, 140)
  const w = clean(b?.w, 28)
  const c = Number.isInteger(b?.c) && b.c >= 0 && b.c < 5 ? b.c : 0
  if (t.length < 2) return Response.json({ error: 'empty' }, { status: 400 })
  // programs fill in the hidden field, or answer faster than anyone can type: tell them it worked and drop it
  if (b?.hp || !(b?.ms > 1500)) return Response.json({ id: 'x' + Date.now().toString(36) })
  try {
    if (!(await allowed(req, 'new', 5))) return Response.json({ error: 'often' }, { status: 429 })
    const n = await add(t, w, c)
    return n ? Response.json({ id: n.id }) : Response.json({ error: 'full' }, { status: 429 })
  } catch {
    return Response.json({ error: 'store' }, { status: 502 })
  }
}
