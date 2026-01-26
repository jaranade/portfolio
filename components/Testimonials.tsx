"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const testimonials = [
    {
        text: "Joshua is a rare breed of developer who understands both the technical and business sides of a product. His work on our platform was instrumental to our launch.",
        author: "Sarah Jenkins",
        role: "CTO, TechFlow",
        image: "/avatar1.png"
    },
    {
        text: "Clean code, clear communication, and incredible attention to detail. Working with Joshua was a seamless experience from start to finish.",
        author: "Michael Chen",
        role: "Product Manager, Innovate Inc.",
        image: "/avatar2.png"
    },
    {
        text: "He took our vague requirements and turned them into a polished, high-performance web application. I couldn't be happier with the result.",
        author: "Emily Rodriguez",
        role: "Founder, StartUp Studio",
        image: "/avatar3.png"
    },
    {
        text: "Technical expertise aside, Joshua's ability to solve complex problems under pressure is what sets him apart. Highly recommended.",
        author: "David Kim",
        role: "Lead Dev, Enterprise Solutions",
        image: "/avatar4.png"
    }
]

export default function Testimonials() {
    return (
        <section className="py-16 md:py-24 bg-zinc-900 text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">What People Say</h2>
                    <p className="text-zinc-400">Feedback from clients and collaborators.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-[#2a2a2a] p-8 rounded-2xl relative hover:bg-zinc-800 transition-colors duration-300"
                        >
                            <Quote className="absolute top-8 right-8 text-white/5 h-12 w-12" />

                            <p className="text-zinc-300 text-lg leading-relaxed mb-6 relative z-10">
                                "{t.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                                    {t.author[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">{t.author}</h4>
                                    <p className="text-sm text-zinc-500">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
