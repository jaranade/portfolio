import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import site from "@/content/site.json"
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

// The stylesheets are fetched at once but do not hold the page back. Of the Japanese font only the few characters in use are asked for.
const fonts = [
  "https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Pinyon+Script&display=swap",
  `https://fonts.googleapis.com/css2?family=Shippori+Mincho+B1:wght@600&text=${encodeURIComponent(site.kanji)}&display=swap`,
]
const addFonts = `${JSON.stringify(fonts)}.forEach(function(h){var l=document.createElement("link");l.rel="stylesheet";l.href=h;document.head.appendChild(l)})`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: addFonts }} />
        <noscript>
          {fonts.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
        </noscript>
        <link rel="preload" as="script" href={site.engine} />
      </head>
      <body>{children}</body>
    </html>
  )
}
