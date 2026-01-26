"use client"

import { motion } from "framer-motion"
import { GitCommit, ExternalLink } from "lucide-react"

export default function GithubActivity() {
    // Generate a static grid of "contributions"
    // We'll create roughly 5 months of data (approx 20 weeks)
    const weeks = 20
    const daysPerWeek = 7

    // Create a deterministic but random-looking pattern
    const contributionLevels = [
        "bg-zinc-800", // Level 0 (None) - 10%
        "bg-emerald-900/40", // Level 1 (Low) - 20%
        "bg-emerald-700/60", // Level 2 (Medium) - 30%
        "bg-emerald-500/80", // Level 3 (High) - 25%
        "bg-emerald-400",    // Level 4 (Peak) - 15%
    ]

    const getContributionLevel = (weekIndex: number, dayIndex: number) => {
        // Create a pseudo-random value based on position to keep it consistent during renders
        const seed = (weekIndex * 7 + dayIndex) * 12.345
        const random = (Math.sin(seed) + 1) / 2

        if (random > 0.9) return 4
        if (random > 0.65) return 3
        if (random > 0.35) return 2
        if (random > 0.15) return 1
        return 0
    }

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <GitCommit className="text-primary" />
                    <span className="text-white">Contribution Activity</span>
                </h3>
                <a
                    href="https://github.com/jaranade"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-zinc-500 hover:text-white flex items-center gap-1 transition-colors"
                >
                    @jaranade <ExternalLink className="w-3 h-3" />
                </a>
            </div>

            <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-6 overflow-hidden">
                <div className="flex gap-1 justify-between">
                    {Array.from({ length: weeks }).map((_, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-1">
                            {Array.from({ length: daysPerWeek }).map((_, dayIndex) => {
                                const levelIndex = getContributionLevel(weekIndex, dayIndex)
                                return (
                                    <motion.div
                                        key={dayIndex}
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            delay: (weekIndex * 0.02) + (dayIndex * 0.01),
                                            duration: 0.2
                                        }}
                                        viewport={{ once: true }}
                                        className={`w-3 h-3 rounded-sm ${contributionLevels[levelIndex]}`}
                                    />
                                )
                            })}
                        </div>
                    ))}
                </div>

                <div className="mt-4 flex items-center justify-end gap-2 text-xs text-zinc-500">
                    <span>Less</span>
                    <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-sm bg-zinc-800" />
                        <div className="w-3 h-3 rounded-sm bg-emerald-900/40" />
                        <div className="w-3 h-3 rounded-sm bg-emerald-700/60" />
                        <div className="w-3 h-3 rounded-sm bg-emerald-500/80" />
                        <div className="w-3 h-3 rounded-sm bg-emerald-400" />
                    </div>
                    <span>More</span>
                </div>
            </div>

            <div className="flex justify-between mt-4 text-sm text-zinc-400 font-mono">
                <div>
                    <span className="text-emerald-400 font-bold">1,234</span>
                    <span className="text-zinc-600 ml-2">contributions in the last year</span>
                </div>
                <div className="text-zinc-600">
                    Jan 1st - Present
                </div>
            </div>
        </div>
    )
}
