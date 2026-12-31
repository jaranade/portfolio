import list from '@/content/songs.json'

/** one song as the page needs it: title, artist, cover, and where to listen to it */
export type Song = { t: string; a: string; i?: string; p?: string; u?: string }

const file = list as { listenbrainz?: string; songs?: Song[] }
/** only for trying things out on your own computer */
const here = !process.env.VERCEL
const user = (here && process.env.LISTENBRAINZ_USER) || file.listenbrainz || ''
const api = (here && process.env.LISTENBRAINZ_API) || 'https://api.listenbrainz.org'

const text = (x: unknown, max = 120) => (typeof x === 'string' ? x.trim().slice(0, max) : '')
const id = (x: unknown) => (typeof x === 'string' && /^[0-9a-f-]{36}$/.test(x) ? x : '')
const shop = (x: unknown) => (typeof x === 'string' && /^https:\/\/(open\.spotify\.com|music\.apple\.com)\/[^\s"'<>]+$/.test(x) ? x : undefined)

/** the last different songs from the public listening diary at ListenBrainz: free, and no key needed */
async function diary(): Promise<Song[]> {
  const r = await fetch(`${api}/1/user/${encodeURIComponent(user)}/listens?count=60`, { headers: { 'User-Agent': 'cherry-tree/1.0' }, cache: 'no-store', signal: AbortSignal.timeout(8000) })
  if (r.status === 404) return [] // no such name
  if (!r.ok) throw new Error(`ListenBrainz answered ${r.status}`)
  const seen = new Set<string>()
  const out: Song[] = []
  for (const x of ((await r.json()) as { payload?: { listens?: any[] } }).payload?.listens ?? []) {
    const m = x?.track_metadata
    const song: Song = { t: text(m?.track_name), a: text(m?.artist_name) }
    const key = `${song.t}|${song.a}`.toLowerCase()
    if (!song.t || seen.has(key)) continue
    seen.add(key)
    const info = m.additional_info ?? {}
    const map = m.mbid_mapping ?? {}
    if (id(map.caa_release_mbid) && Number.isSafeInteger(map.caa_id)) song.i = `https://coverartarchive.org/release/${map.caa_release_mbid}/${map.caa_id}-250.jpg`
    // where it was really played comes first, then a known page for the same song, then a search for it
    const known = [info.spotify_id, info.origin_url, ...(map.url_rels ?? []).map((u: any) => u?.url)].map(shop).filter(Boolean) as string[]
    song.u = shop(info.spotify_id) ?? shop(info.origin_url) ?? known.find((u) => u.includes('spotify')) ?? known[0] ?? `https://open.spotify.com/search/${encodeURIComponent(`${song.t} ${song.a}`)}`
    out.push(song)
    if (out.length === 8) break
  }
  return out
}

const byHand = () => (file.songs ?? []).filter((s) => s?.t).slice(0, 8)

/** what has been playing lately, otherwise the list written by hand in content/songs.json */
export async function songs(): Promise<{ from: 'live' | 'list' | 'none'; songs: Song[] }> {
  if (user) {
    try {
      const got = await diary()
      if (got.length) return { from: 'live', songs: got }
    } catch (e) {
      // while the site runs, a failed try leaves the last good answer standing. While it is being built there is none yet.
      if (process.env.NEXT_PHASE !== 'phase-production-build') throw e
      console.error('songs:', e instanceof Error ? e.message : e)
    }
  }
  const l = byHand()
  return { from: l.length ? 'list' : 'none', songs: l }
}
