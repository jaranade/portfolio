'use client'

import { useCallback, useEffect, useState, type CSSProperties, type FormEvent } from 'react'
import type { Note } from '@/lib/notes'

const PAPER = ['#b33a26', '#d9a63f', '#e9e1cd', '#3a5c9c', '#764a86']
const s: Record<string, CSSProperties> = {
  page: { minHeight: '100svh', background: '#0c1d35', color: '#fbf6e9', font: "500 17px/1.45 'Host Grotesk','Segoe UI',system-ui,sans-serif", padding: '48px 20px 80px' },
  col: { maxWidth: 760, margin: '0 auto' },
  h1: { fontSize: 40, lineHeight: 1.05, letterSpacing: '-.045em', fontWeight: 700, margin: 0 },
  h2: { fontSize: 20, letterSpacing: '-.02em', fontWeight: 700, margin: '40px 0 12px' },
  row: { display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' },
  card: { background: '#fbf6e9', color: '#12213a', borderRadius: 4, padding: '16px 18px', marginBottom: 12 },
  text: { font: "500 20px/1.35 'Newsreader',Georgia,serif", margin: 0, overflowWrap: 'anywhere' },
  meta: { margin: '6px 0 12px', fontSize: 15, color: '#44526a' },
  main: { minHeight: 44, padding: '0 20px', borderRadius: 999, border: 0, background: '#12213a', color: '#fbf6e9', font: 'inherit', fontWeight: 600, cursor: 'pointer' },
  side: { minHeight: 44, padding: '0 16px', borderRadius: 999, border: '1.5px solid #12213a', background: 'transparent', color: '#12213a', font: 'inherit', fontWeight: 600, cursor: 'pointer' },
  input: { minHeight: 48, flex: '1 1 260px', padding: '0 14px', borderRadius: 14, border: '1.5px solid rgba(251,246,233,.72)', background: 'transparent', color: '#fbf6e9', font: 'inherit' },
}

export default function Desk() {
  const [key, setKey] = useState('')
  const [lists, setLists] = useState<{ waiting: Note[]; shown: Note[] } | null>(null)
  const [msg, setMsg] = useState('')

  const load = useCallback(async (k: string) => {
    const r = await fetch('/api/notes/keep', { headers: { Authorization: `Bearer ${k}` }, cache: 'no-store' }).catch(() => null)
    if (r?.ok) {
      sessionStorage.setItem('notes-key', k)
      setLists(await r.json())
      setMsg('')
    } else {
      sessionStorage.removeItem('notes-key')
      setLists(null)
      setMsg(r?.status === 401 ? 'That key does not fit.' : r?.status === 429 ? 'Too many tries. Wait an hour.' : r?.status === 503 ? 'The place where notes are kept is not connected yet.' : 'The site did not answer. Try again.')
    }
  }, [])

  useEffect(() => {
    const k = sessionStorage.getItem('notes-key')
    if (k) {
      setKey(k)
      load(k)
    }
  }, [load])

  const act = async (id: string, what: 'show' | 'remove') => {
    const r = await fetch('/api/notes/keep', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'content-type': 'application/json' }, body: JSON.stringify({ id, act: what }) }).catch(() => null)
    if (!r?.ok) setMsg('That did not go through. Try again.')
    else load(key)
  }

  const item = (n: Note, isNew: boolean) => (
    <li key={n.id} style={{ ...s.card, borderLeft: `10px solid ${PAPER[n.c] ?? PAPER[2]}` }}>
      <p style={s.text}>{n.t}</p>
      <p style={s.meta}>
        {n.w || 'No name'}, {new Date(n.at).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}
      </p>
      <div style={s.row}>
        {isNew && (
          <button style={s.main} onClick={() => act(n.id, 'show')}>
            Show it on the site
          </button>
        )}
        <button style={s.side} onClick={() => confirm('Delete this note for good?') && act(n.id, 'remove')}>
          Delete
        </button>
      </div>
    </li>
  )

  return (
    <main style={s.page}>
      <div style={s.col}>
        <h1 style={s.h1}>Notes to read</h1>
        {!lists ? (
          <form
            style={{ ...s.row, marginTop: 24 }}
            onSubmit={(e: FormEvent) => {
              e.preventDefault()
              load(key)
            }}
          >
            <input style={s.input} type="password" aria-label="Your key" placeholder="Your key" value={key} onChange={(e) => setKey(e.target.value)} autoComplete="current-password" />
            <button style={{ ...s.main, background: '#fbf6e9', color: '#12213a' }}>Open</button>
          </form>
        ) : (
          <>
            <h2 style={s.h2}>Waiting for you: {lists.waiting.length}</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>{lists.waiting.map((n) => item(n, true))}</ul>
            {!lists.waiting.length && <p>Nothing new.</p>}
            <h2 style={s.h2}>On the hill: {lists.shown.length}</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>{lists.shown.map((n) => item(n, false))}</ul>
          </>
        )}
        <p role="alert" style={{ minHeight: 24, marginTop: 18 }}>
          {msg}
        </p>
      </div>
    </main>
  )
}
