import { createHash, timingSafeEqual } from 'crypto'

/* a small store at Upstash, reached over its web address. Shared by the banners and the songs. */

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
/** only for trying things out on your own computer: everything is gone when the server stops */
const demo = process.env.NOTES_DEMO === '1' && !process.env.VERCEL

export const ready = () => demo || Boolean(url && token)

const mem = ((globalThis as any).__notes ??= { h: new Map<string, Map<string, string>>(), n: new Map<string, { v: number; until: number }>() })

export type Cmd = (string | number)[]

/** a few Redis commands, sent in one go over Upstash's web address */
export async function redis(cmds: Cmd[]): Promise<any[]> {
  if (demo) return cmds.map(local)
  const r = await fetch(`${url}/multi-exec`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
    cache: 'no-store',
  })
  if (!r.ok) throw new Error(`store answered ${r.status}`)
  return ((await r.json()) as { result: any }[]).map((x) => x.result)
}

function local([op, key, a, b]: Cmd): any {
  const k = String(key)
  const h: Map<string, string> = mem.h.get(k) ?? new Map()
  if (op === 'HSET') return mem.h.set(k, h.set(String(a), String(b))) && 1
  if (op === 'HGET') return h.get(String(a)) ?? null
  if (op === 'HDEL') return h.delete(String(a)) ? 1 : 0
  if (op === 'HLEN') return h.size
  if (op === 'HVALS') return [...h.values()]
  const q = mem.n.get(k)
  const now = Date.now()
  if (op === 'INCR') {
    const v = q && q.until > now ? { ...q, v: q.v + 1 } : { v: 1, until: now + 36e5 }
    mem.n.set(k, v)
    return v.v
  }
  return 1
}

/** true while this visitor is under the limit for the hour. The address is only kept scrambled, and for one hour. */
export async function allowed(req: Request, what: string, max: number) {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'none'
  const key = `notes:${what}:${createHash('sha256').update(`${process.env.NOTES_KEY ?? ''}|${ip}|${Math.floor(Date.now() / 36e5)}`).digest('hex').slice(0, 24)}`
  const [n] = await redis([['INCR', key], ['EXPIRE', key, 3600]])
  return n <= max
}

/** the owner's key, compared without giving away how much of it was right */
export function isOwner(req: Request) {
  const want = process.env.NOTES_KEY ?? ''
  if (want.length < 12) return false
  const got = (req.headers.get('authorization') ?? '').replace(/^Bearer /, '')
  const h = (x: string) => createHash('sha256').update(x).digest()
  return timingSafeEqual(h(got), h(want))
}
