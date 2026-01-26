"use client"

/* eslint-disable react-hooks/exhaustive-deps */

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { atomDark } from "react-syntax-highlighter/dist/cjs/styles/prism"
import { IconCheck, IconCopy } from "@tabler/icons-react"

interface CodeBlockProps {
  language: string
  code: string
  filename?: string
  highlightLines?: number[]
  onComplete?: () => void
}

const CodeBlock: React.FC<CodeBlockProps> = ({ language, code, filename, highlightLines = [], onComplete }) => {
  const [copied, setCopied] = useState(false)
  const [displayedCode, setDisplayedCode] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const typewriterRef = useRef<NodeJS.Timeout | null>(null)
  const hasCompletedTyping = useRef(false)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => {
    if (hasCompletedTyping.current) {
      return
    }

    let currentIndex = 0

    const typeNextCharacter = () => {
      if (currentIndex < code.length) {
        setDisplayedCode(code.slice(0, currentIndex + 1))
        currentIndex++
        typewriterRef.current = setTimeout(typeNextCharacter, 10)
      } else {
        setIsTyping(false)
        hasCompletedTyping.current = true
        onComplete?.()
      }
    }

    typeNextCharacter()

    return () => {
      if (typewriterRef.current) {
        clearTimeout(typewriterRef.current)
      }
    }
  }, []) // Empty dependency array

  return (
    <div className="w-full rounded-lg bg-zinc-950 overflow-hidden border border-zinc-900 border-b border-b-zinc-800 flex flex-col">
      {filename && (
        <div className="flex justify-between items-center px-4 py-2 border-b border-zinc-800 bg-zinc-900/50 shrink-0">
          <div className="text-sm text-zinc-400 font-mono">{filename}</div>
          <button onClick={copyToClipboard} className="text-sm text-zinc-400 hover:text-white transition-colors">
            {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
          </button>
        </div>
      )}
      <div className="relative font-mono grow">
        {/* Invisible full code to set layout dimensions */}
        <div className="p-4 opacity-0 pointer-events-none select-none" aria-hidden="true">
          <SyntaxHighlighter
            language={language}
            style={atomDark}
            customStyle={{ margin: 0, padding: 0, background: "transparent" }}
            showLineNumbers
            wrapLines={true}
            wrapLongLines={true}
          >
            {code}
          </SyntaxHighlighter>
        </div>

        {/* Visible animated code overlay */}
        <div className="absolute inset-0 p-4 overflow-auto">
          <SyntaxHighlighter
            language={language}
            style={atomDark}
            customStyle={{ margin: 0, padding: 0, background: "transparent" }}
            showLineNumbers
            wrapLines={true}
            wrapLongLines={true}
          >
            {displayedCode + (isTyping ? "▋" : "")}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  )
}

export default CodeBlock
