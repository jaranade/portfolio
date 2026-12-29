import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import "./six-views.css"

const title = "Joshua Ranade"
const description =
  "I learn how a hard problem works, break it into parts small enough to solve, and solve them. Six views of my work, my journey and what I want to build next."

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jaranade.dev"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    images: [{ url: "/six-views/og.jpg", width: 1200, height: 630, alt: "Six Views of Joshua Ranade" }],
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#0c1d35" }

const fonts =
  "https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Shippori+Mincho+B1:wght@600&family=Pinyon+Script&display=swap"

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fonts} />
        <link rel="preload" as="script" href="/six-views/engine.js" />
      </head>
      <body>{children}</body>
    </html>
  )
}
