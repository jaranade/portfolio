"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Send, Github, Linkedin, Twitter, Mail } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const formSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
})

type FormData = z.infer<typeof formSchema>

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    })

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000))
        setIsSubmitting(false)
        setIsSuccess(true)
        reset()
        setTimeout(() => setIsSuccess(false), 5000)
    }

    return (
        <section className="py-16 md:py-24 bg-black text-white relative" id="contact">
            <div className="container px-4 md:px-6 max-w-2xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">Get in Touch</h2>
                    <p className="text-zinc-400">
                        Have a project in mind or just want to chat? Send me a message.
                    </p>
                </motion.div>

                <motion.div
                    id="contact-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="bg-black border border-white/10 p-8 rounded-2xl shadow-2xl relative overflow-hidden"
                >
                    {isSuccess && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 bg-black/90 z-20 flex items-center justify-center flex-col text-center p-8"
                        >
                            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4">
                                <Send className="text-white h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                            <p className="text-zinc-400">Thanks for reaching out. I'll get back to you soon.</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-zinc-300">Name</label>
                            <input
                                {...register("name")}
                                className="w-full bg-[#1a1a1a] text-white border border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-zinc-600"
                                placeholder="John Doe"
                            />
                            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-zinc-300">Email</label>
                            <input
                                {...register("email")}
                                type="email"
                                className="w-full bg-[#1a1a1a] text-white border border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-zinc-600"
                                placeholder="john@example.com"
                            />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-zinc-300">Message</label>
                            <textarea
                                {...register("message")}
                                rows={5}
                                className="w-full bg-[#1a1a1a] text-white border border-zinc-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-zinc-600 resize-none"
                                placeholder="Tell me about your project..."
                            />
                            {errors.message && <p className="text-red-500 text-sm">{errors.message.message}</p>}
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg rounded-lg"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Sending..." : "Send Message"}
                        </Button>
                    </form>
                </motion.div>

                <div className="mt-16 text-center space-y-4">
                    <p className="text-zinc-500">Or connect with me on social media</p>
                    <div className="flex justify-center gap-6">
                        <Link href="https://github.com" className="text-zinc-400 hover:text-white transition-colors hover:scale-110">
                            <Github className="h-6 w-6" />
                        </Link>
                        <Link href="https://linkedin.com" className="text-zinc-400 hover:text-white transition-colors hover:scale-110">
                            <Linkedin className="h-6 w-6" />
                        </Link>
                        <Link href="mailto:hello@joshuaranade.com" className="text-zinc-400 hover:text-white transition-colors hover:scale-110">
                            <Mail className="h-6 w-6" />
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    )
}
