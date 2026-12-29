"use client"

import { useEffect, useRef } from "react"

type Site = { mount: (root: HTMLElement) => () => void }

declare global {
  interface Window {
    Site?: Site
  }
}

let engine: Promise<Site> | null = null

// public/six-views/engine.js draws every moving scene (WebGL2). The page can be read without it.
function loadEngine() {
  engine ??= new Promise<Site>((resolve, reject) => {
    const script = document.createElement("script")
    script.src = "/six-views/engine.js"
    script.onload = () => (window.Site ? resolve(window.Site) : reject(new Error("The engine did not start")))
    script.onerror = () => {
      engine = null
      reject(new Error("The engine did not load"))
    }
    document.head.appendChild(script)
  })
  return engine
}

export default function SixViews({ html }: { html: string }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let gone = false
    let stop: (() => void) | undefined
    loadEngine()
      .then((site) => {
        if (!gone && root.current) stop = site.mount(root.current)
      })
      .catch((error) => console.error(error))
    return () => {
      gone = true
      stop?.()
    }
  }, [])

  return <div ref={root} className="page" dangerouslySetInnerHTML={{ __html: html }} />
}
