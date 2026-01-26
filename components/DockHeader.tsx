"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Sun, Moon, Home, FolderKanban, Code, Phone } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const DockHeader = () => {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  const navigationItems = [
    { icon: Home, label: "Home", href: "#hero" },
    { icon: FolderKanban, label: "Projects", href: "#projects" },
    { icon: Code, label: "Skills", href: "#about" },
    { icon: Phone, label: "Contact Me", href: "#contact" }
  ]

  return (
    <TooltipProvider delayDuration={0}>
      <header className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-auto">
        <nav className="bg-background/80 backdrop-blur-lg border rounded-full p-1.5 sm:p-2 shadow-lg flex items-center justify-center gap-1 sm:gap-2">
          {navigationItems.map(({ icon: Icon, label, href }) => (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <a href={href} className="block">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-9 h-9 sm:w-12 sm:h-12 rounded-full hover:bg-muted transition-all data-[state=active]:scale-110 hover:scale-110"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="sr-only">{label}</span>
                  </Button>
                </a>
              </TooltipTrigger>
              <TooltipContent side="top" className="hidden sm:block">
                {label}
              </TooltipContent>
            </Tooltip>
          ))}


        </nav>
      </header>
    </TooltipProvider>
  )
}

export default DockHeader