"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card"
import { Badge } from "@/components/ui/badge"
import ExpandableCard from "@/components/ui/expandable-card"

const portfolioProjects = [
    {
        title: "Nice Guys Burgers",
        url: "https://niceguysburgers.com",
        category: "Restaurant & E-commerce",
        description: "Modern restaurant website featuring online ordering system, dynamic menu management, and integrated location finder for a seamless customer experience.",
        technologies: ["React", "E-commerce", "Stripe", "Google Maps API"],
        image: "/ngb.png"
    },
    {
        title: "Transfluence",
        url: "https://transfluence.com",
        category: "Influencer Marketing Platform",
        description: "A modern influencer marketing platform connecting brands with content creators. Built with cutting-edge web technologies for optimal performance and seamless user experience.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "API Integration"],
        image: "/transfluence.png"
    },
    {
        title: "Parnasoft",
        url: "https://parnasoft.com",
        category: "Enterprise Software Solutions",
        description: "Enterprise software solutions platform featuring custom business applications and workflow automation tools designed to streamline operations and boost productivity.",
        technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
        image: "/parnasoft.png"
    },
    {
        title: "Lebenshilfe",
        url: "https://lebenshilfe.com",
        category: "Community Support Platform",
        description: "Accessible community support website with multilingual content management and comprehensive resource directory, built with accessibility and inclusivity at its core.",
        technologies: ["Next.js", "CMS", "Accessibility", "i18n"],
        image: "/lebenshilfe.png"
    }
]

const otherProjects = [
    {
        description: "Open Source",
        title: "React Component Library",
        src: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
        ctaText: "View",
        ctaLink: "https://github.com",
        content: () => (
            <p>
                A collection of reusable React components built with TypeScript and Tailwind CSS.
                Features include accessible UI elements, smooth animations, and comprehensive documentation.
                <br /><br />
                Used by developers worldwide to build modern web applications faster and more efficiently.
            </p>
        )
    },
    {
        description: "Personal Project",
        title: "Task Management App",
        src: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&auto=format&fit=crop",
        ctaText: "View",
        ctaLink: "https://github.com",
        content: () => (
            <p>
                A full-stack task management application with real-time collaboration features.
                Built with Next.js, PostgreSQL, and WebSocket for instant updates.
                <br /><br />
                Includes drag-and-drop task organization, team workspaces, and productivity analytics.
            </p>
        )
    },
    {
        description: "Freelance",
        title: "E-commerce Dashboard",
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
        ctaText: "View",
        ctaLink: "https://github.com",
        content: () => (
            <p>
                An analytics dashboard for e-commerce businesses featuring real-time sales tracking,
                inventory management, and customer insights.
                <br /><br />
                Built with React, D3.js for data visualization, and integrated with multiple payment gateways.
            </p>
        )
    },
    {
        description: "Experiment",
        title: "AI Chat Interface",
        src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop",
        ctaText: "View",
        ctaLink: "https://github.com",
        content: () => (
            <p>
                An experimental chat interface powered by AI with natural language processing capabilities.
                Features include context-aware responses and multi-language support.
                <br /><br />
                Built using OpenAI API, Next.js, and streaming responses for real-time interaction.
            </p>
        )
    }
]

export default function Projects() {
    return (
        <section className="py-16 md:py-24 bg-black text-white" id="projects">
            <div className="container mx-auto px-4 md:px-6">

                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">Selected Work</h2>
                    <p className="text-zinc-400 text-base max-w-2xl">
                        A diverse collection of projects ranging from enterprise-scale applications to customer-facing platforms.
                    </p>
                </div>

                {/* Featured Projects */}
                <div className="space-y-20 mb-20">
                    {portfolioProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                        >
                            {/* 3D Card Side */}
                            <div className="w-full lg:w-3/5">
                                <CardContainer className="inter-var">
                                    <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-primary/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[40rem] h-auto rounded-xl p-6 border">
                                        <CardItem
                                            translateZ="50"
                                            className="text-2xl font-bold text-neutral-600 dark:text-white"
                                        >
                                            {project.title}
                                        </CardItem>
                                        <CardItem
                                            as="p"
                                            translateZ="60"
                                            className="text-neutral-500 text-base max-w-sm mt-2 dark:text-neutral-300"
                                        >
                                            {project.category}
                                        </CardItem>
                                        <CardItem translateZ="100" className="w-full mt-4">
                                            <Image
                                                src={project.image}
                                                height="1000"
                                                width="1000"
                                                className="h-80 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                                                alt={project.title}
                                            />
                                        </CardItem>
                                        <div className="flex justify-between items-center mt-6">
                                            <CardItem
                                                translateZ={20}
                                                as={Link}
                                                href={project.url}
                                                target="_blank"
                                                className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white flex items-center gap-2"
                                            >
                                                Visit Site
                                                <ExternalLink className="w-3 h-3" />
                                            </CardItem>
                                            <CardItem
                                                translateZ={20}
                                                as="div"
                                                className="px-4 py-2 rounded-xl bg-primary/10 dark:bg-white dark:text-black text-white text-xs font-bold"
                                            >
                                                View Project
                                            </CardItem>
                                        </div>
                                    </CardBody>
                                </CardContainer>
                            </div>

                            {/* Content Side */}
                            <div className="w-full lg:w-2/5 space-y-6">
                                <div className="text-primary font-medium tracking-wide uppercase text-sm">
                                    {project.category}
                                </div>
                                <h3 className="text-3xl md:text-4xl font-bold">{project.title}</h3>
                                <p className="text-zinc-400 text-lg leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech, idx) => (
                                        <Badge key={idx} variant="secondary" className="bg-zinc-800 text-zinc-300 hover:bg-zinc-700">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Other Projects Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mt-32"
                >
                    <div className="mb-12 text-center">
                        <h3 className="text-2xl md:text-3xl font-bold mb-3">Other Projects</h3>
                        <p className="text-zinc-400 text-base max-w-2xl mx-auto">
                            Experiments, open source contributions, and side projects.
                        </p>
                    </div>

                    <ExpandableCard cards={otherProjects} />
                </motion.div>

            </div>
        </section>
    )
}
