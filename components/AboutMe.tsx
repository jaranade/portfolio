"use client"

import { motion } from "framer-motion"
import { CometCard } from "@/components/ui/comet-card"
import CodeBlock from "./ui/code-block"
import GithubActivity from "./GithubActivity"
import { Tooltip } from "@/components/ui/tooltip-card"

const developerCode = `interface Developer {
  name: string;
  role: string;
  location: string;
  experience: number;
  specialties: string[];
  currentFocus: string[];
  philosophy: string;
}

const joshua: Developer = {
  name: "Joshua Ranade",
  role: "Full-Stack Developer & Automation Specialist",
  location: "Remote",
  experience: 5, // years
  
  specialties: [
    "React & Next.js",
    "TypeScript",
    "Node.js & Python",
    "Cloud Architecture (AWS)",
    "CI/CD Automation",
    "Database Design"
  ],
  
  currentFocus: [
    "AI/ML Integration",
    "Microservices Architecture",
    "Performance Optimization",
    "Developer Tooling"
  ],
  
  philosophy: "I believe reliability is forged in chaos. By pushing distributed systems to their breaking points, I architect solutions that don't just survive scale—they thrive in it."
};

export default joshua;`

export default function AboutMe() {
    const handleContactClick = () => {
        const contactSection = document.getElementById('contact');
        contactSection?.scrollIntoView({ behavior: 'smooth' });
    }

    return (
        <section className="py-16 md:py-24 bg-zinc-900 text-white overflow-hidden relative" id="about">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500">
                        About Me
                    </h2>
                    <div className="text-zinc-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                        I am a <span className="text-zinc-100 font-medium">Software Engineer</span> specializing in{" "}
                        <Tooltip
                            containerClassName="border-b border-dashed border-zinc-600 cursor-help"
                            content={
                                <div className="space-y-2">
                                    <p className="font-bold text-white">Distributed Systems</p>
                                    <p className="text-xs">
                                        Experience with high-scale microservices, secret storage systems, and protocol migrations (WCF to gRPC).
                                    </p>
                                </div>
                            }
                        >
                            <span className="text-white hover:text-primary transition-colors">Distributed Systems Reliability</span>
                        </Tooltip>{" "}
                        and{" "}
                        <Tooltip
                            containerClassName="border-b border-dashed border-zinc-600 cursor-help"
                            content={
                                <div className="space-y-2">
                                    <p className="font-bold text-white">Performance Engineering</p>
                                    <p className="text-xs">
                                        Systematic stress testing, fault simulation, and reducing regression detection time by 40%.
                                    </p>
                                </div>
                            }
                        >
                            <span className="text-white hover:text-primary transition-colors">Performance Engineering</span>
                        </Tooltip>
                        . <br className="hidden md:block my-4" />
                        My passion lies in building{" "}
                        <Tooltip
                            containerClassName="border-b border-dashed border-zinc-600 cursor-help"
                            content={
                                <div className="space-y-2">
                                    <p className="font-bold text-white">Full-Stack Development</p>
                                    <p className="text-xs">
                                        Building responsive interfaces with Next.js/React and robust .NET/Node.js backends.
                                    </p>
                                </div>
                            }
                        >
                            <span className="text-white hover:text-primary transition-colors">resilient full-stack applications</span>
                        </Tooltip>{" "}
                        and automating complex workflows to drive efficiency.
                    </div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-24 items-start max-w-7xl mx-auto">
                    {/* Left Column: Profile Card */}
                    <div className="flex flex-col gap-8">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="flex justify-center lg:justify-end"
                        >
                            <CometCard>
                                <button
                                    type="button"
                                    onClick={handleContactClick}
                                    className="my-4 flex w-full max-w-[28rem] cursor-pointer flex-col items-stretch rounded-[24px] border-0 bg-[#1F2121] p-4 saturate-0 md:p-6 hover:saturate-100 transition-all duration-300 shadow-2xl"
                                    aria-label="Contact Joshua Ranade"
                                    style={{
                                        transformStyle: "preserve-3d",
                                        transform: "none",
                                        opacity: 1,
                                    }}
                                >
                                    <div className="mx-2 flex-1">
                                        <div className="relative mt-2 aspect-[4/5] w-full">
                                            <img
                                                loading="lazy"
                                                className="absolute inset-0 h-full w-full rounded-[20px] bg-[#000000] object-cover contrast-75"
                                                alt="Joshua Ranade"
                                                src="/JRBGR.png"
                                                style={{
                                                    boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                                                    opacity: 1,
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-6 flex flex-col items-start p-2 font-mono text-white">
                                        <div className="flex w-full items-center justify-between mb-2">
                                            <div className="text-2xl font-bold">Joshua Ranade</div>
                                            <div className="text-sm text-gray-300 opacity-50">@jaranade</div>
                                        </div>
                                        <div className="text-sm text-gray-400 font-medium">Full-Stack Developer & Automation Specialist</div>
                                        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-bold uppercase tracking-wider">
                                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                            Available for work
                                        </div>
                                    </div>
                                </button>
                            </CometCard>
                        </motion.div>
                    </div>

                    {/* Right Column: Code & Git Activity */}
                    <div className="flex flex-col gap-12">
                        {/* Code Block */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="bg-[#1e1e1e] rounded-xl overflow-hidden border border-zinc-800 shadow-xl"
                        >
                            <CodeBlock
                                language="typescript"
                                code={developerCode}
                                filename="developer.ts"
                            />
                        </motion.div>

                        {/* GitHub Activity */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            <GithubActivity />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
