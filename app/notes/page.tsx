import type { Metadata } from 'next'
import Desk from './desk'

export const metadata: Metadata = { title: 'Notes to read', robots: { index: false, follow: false } }

export default function Page() {
  return <Desk />
}
