import { randomBytes } from 'crypto'
import { redis } from './store'

export { allowed, isOwner, ready } from './store'

/** A visitor's note. New ones wait until the owner has read them. */
export type Note = { id: string; t: string; w: string; c: number; at: number }

const SHOWN = 'notes:shown'
const WAITING = 'notes:waiting'
const sort = (l: string[]) => (l ?? []).map((x) => JSON.parse(x) as Note).sort((a, b) => b.at - a.at)

export const shown = async () => sort((await redis([['HVALS', SHOWN]]))[0])
export const waiting = async () => sort((await redis([['HVALS', WAITING]]))[0])

export async function add(t: string, w: string, c: number): Promise<Note | null> {
  const [n] = await redis([['HLEN', WAITING]])
  if (n >= 500) return null // somebody is flooding it: stop taking more until these are read
  const note: Note = { id: randomBytes(9).toString('base64url'), t, w, c, at: Date.now() }
  await redis([['HSET', WAITING, note.id, JSON.stringify(note)]])
  return note
}

export async function show(id: string) {
  const [v] = await redis([['HGET', WAITING, id]])
  if (!v) return false
  await redis([['HSET', SHOWN, id, v], ['HDEL', WAITING, id]])
  return true
}

export const remove = (id: string) => redis([['HDEL', WAITING, id], ['HDEL', SHOWN, id]])
