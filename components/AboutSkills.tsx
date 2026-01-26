"use client"

import { motion } from "framer-motion"
import { Code2, Palette, Zap, Database, Cloud, Terminal } from "lucide-react"
import AnimatedSkillCard from "./AnimatedSkillCard"
import CodeBlock from "./ui/code-block"
import { ClaudeLogo, OpenAILogo, GeminiLogo, MetaIconOutline } from "./Logos"

const skillCategories = [
    {
        title: "Frontend Development",
        description: "Building beautiful, responsive user interfaces",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
        icon: Palette,
        logoComponents: [
            <Palette key="palette" className="w-8 h-8 text-blue-400" />,
            <Code2 key="code" className="w-8 h-8 text-cyan-400" />,
            <Terminal key="terminal" className="w-8 h-8 text-purple-400" />,
        ]
    },
    {
        title: "Backend & APIs",
        description: "Scalable server-side solutions and integrations",
        items: ["Node.js", ".NET Core", "Python", "PostgreSQL"],
        icon: Database,
        logoComponents: [
            <Database key="db" className="w-8 h-8 text-green-400" />,
            <Code2 key="code2" className="w-8 h-8 text-emerald-400" />,
            <Terminal key="term" className="w-8 h-8 text-teal-400" />,
        ]
    },
    {
        title: "DevOps & Automation",
        description: "Streamlining workflows and deployment pipelines",
        items: ["Docker", "Kubernetes", "CI/CD", "AWS"],
        icon: Cloud,
        logoComponents: [
            <Cloud key="cloud" className="w-8 h-8 text-orange-400" />,
            <Zap key="zap" className="w-8 h-8 text-yellow-400" />,
            <Terminal key="terminal2" className="w-8 h-8 text-amber-400" />,
        ]
    }
]

const developerCode = `import { cn } from "@/lib/utils";
import { useState } from "react";

export const Component = () => {
  const [count, setCount] = useState(0);

  return (
    <div className={cn("flex flex-col items-center gap-4 p-4 rounded-lg")}>
      <h1 className="text-2xl font-bold mb-2">Component Example</h1>
      <h2 className="text-xl font-semibold">{count}</h2>
      <div className="flex gap-2">
        <button onClick={() => setCount((prev) => prev - 1)}>-</button>
        <button onClick={() => setCount((prev) => prev + 1)}>+</button>
      </div>
    </div>
  );
};`

export default function AboutSkills() {
    return (
        <section className="py-16 md:py-24 bg-zinc-900 text-white overflow-hidden relative" id="about">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">About Me</h2>
                    <p className="text-zinc-400 text-base max-w-2xl mx-auto">
                        A diverse skill set spanning the full stack, from pixel-perfect UIs to robust backend systems.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                                ease: "easeOut"
                            }}
                            viewport={{ once: true, margin: "-50px" }}
                        >
                            <AnimatedSkillCard
                                title={category.title}
                                description={category.description}
                                items={category.items}
                                icon={category.icon}
                                logoComponents={category.logoComponents}
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Code Block Section - Moved Below Cards */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto"
                >
                    <CodeBlock
                        language="typescript"
                        code={developerCode}
                        filename="component.tsx"
                    />
                </motion.div>
            </div>
        </section>
    )
}
