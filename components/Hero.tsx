"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
    return (
        <div className="w-full relative min-h-screen flex items-center justify-center">
            <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center w-full">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-10 relative"
                >
                    <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-[3px] border-white/10 overflow-hidden relative shadow-[0_0_50px_rgba(255,255,255,0.05)] hover:border-white/30 transition-colors duration-500">
                        <Image
                            src="/josh.jpeg"
                            alt="Joshua Ranade"
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                    className="max-w-4xl w-full"
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
                        Joshua Ranade
                    </h1>
                    <p className="text-xl md:text-3xl text-zinc-300 font-light mb-8 max-w-2xl mx-auto leading-relaxed">
                        Scalable Applications. Stunning Websites.
                    </p>
                    <p className="max-w-[700px] text-zinc-400 text-lg md:text-xl mb-10 mx-auto leading-relaxed">
                        I build scalable applications and create stunning websites that increase income. My focus is on delivering high-performance solutions that drive real business growth.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row gap-6 items-center justify-center"
                >
                    <a href="#projects">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-7 text-lg hover-lift hover-glow transition-all duration-300 shadow-lg shadow-primary/20">
                            View Work <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </a>

                    <div className="flex items-center gap-8">
                        <Link href="https://github.com" target="_blank" className="text-zinc-400 hover:text-white transition-colors transform hover:scale-110 duration-200">
                            <Github className="h-7 w-7" />
                        </Link>
                        <Link href="https://linkedin.com" target="_blank" className="text-zinc-400 hover:text-white transition-colors transform hover:scale-110 duration-200">
                            <Linkedin className="h-7 w-7" />
                        </Link>
                        <Link href="mailto:hello@joshuaranade.com" className="text-zinc-400 hover:text-white transition-colors transform hover:scale-110 duration-200">
                            <Mail className="h-7 w-7" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
