"use client";
import { animate, motion } from "framer-motion";
import React, { useEffect } from "react";
import {
    Card,
    CardTitle,
    CardDescription,
    CardSkeletonContainer,
    Container,
    Sparkles
} from "@/components/ui/animated-card";

// Icons
import { FaReact, FaHtml5, FaNodeJs, FaPython, FaDatabase, FaDocker, FaAws, FaLinux } from "react-icons/fa";
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiDotnet, SiPostgresql, SiKubernetes, SiGithubactions } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

export default function Skills() {
    return (
        <section className="py-16 md:py-24 bg-black text-white relative" id="skills">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">Skills & Expertise</h2>
                    <p className="text-zinc-400 text-base max-w-2xl mx-auto">
                        A diverse skill set spanning the full stack, from pixel-perfect UIs to robust backend systems.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FrontendCard />
                    <BackendCard />
                    <DevOpsCard />
                    <CertificationsCard />
                </div>
            </div>
        </section>
    );
}

const FrontendCard = () => {
    return (
        <Card className="bg-zinc-900/50 border-zinc-800">
            <CardSkeletonContainer>
                <FrontendSkeleton />
            </CardSkeletonContainer>
            <CardTitle>Frontend Development</CardTitle>
            <CardDescription>
                Building beautiful, responsive user interfaces with modern React ecosystems.
            </CardDescription>
        </Card>
    );
};

const BackendCard = () => {
    return (
        <Card className="bg-zinc-900/50 border-zinc-800">
            <CardSkeletonContainer>
                <BackendSkeleton />
            </CardSkeletonContainer>
            <CardTitle>Backend & APIs</CardTitle>
            <CardDescription>
                Scalable server-side solutions, microservices, and high-performance APIs.
            </CardDescription>
        </Card>
    );
};

const DevOpsCard = () => {
    return (
        <Card className="bg-zinc-900/50 border-zinc-800">
            <CardSkeletonContainer>
                <DevOpsSkeleton />
            </CardSkeletonContainer>
            <CardTitle>DevOps & Automation</CardTitle>
            <CardDescription>
                Streamlining workflows, containerization, and cloud infrastructure.
            </CardDescription>
        </Card>
    );
};

const CertificationsCard = () => {
    return (
        <Card className="bg-zinc-900/50 border-zinc-800">
            <CardSkeletonContainer>
                <CertificationsSkeleton />
            </CardSkeletonContainer>
            <CardTitle>Certifications</CardTitle>
            <CardDescription>
                <span className="block font-semibold text-zinc-300">Microsoft Certified:</span>
                Azure AI Engineer & Fundamentals
            </CardDescription>
        </Card>
    );
};

// Animation Sequence Helper
const useFloatingAnimation = (scopeId: string) => {
    const scale = [1, 1.1, 1];
    const transform = ["translateY(0px)", "translateY(-4px)", "translateY(0px)"];

    useEffect(() => {
        const sequence = [
            [`.${scopeId}-1`, { scale, transform }, { duration: 0.8 }],
            [`.${scopeId}-2`, { scale, transform }, { duration: 0.8 }],
            [`.${scopeId}-3`, { scale, transform }, { duration: 0.8 }],
        ];
        // @ts-ignore
        animate(sequence, { repeat: Infinity, repeatDelay: 1 });
    }, [scopeId]);
};

const FrontendSkeleton = () => {
    useFloatingAnimation("fe");
    return (
        <div className="p-8 overflow-hidden h-full relative flex items-center justify-center">
            <div className="flex flex-row shrink-0 justify-center items-center gap-2">
                <Container className="h-8 w-8 fe-1">
                    <FaHtml5 className="h-4 w-4 text-orange-500" />
                </Container>
                <Container className="h-12 w-12 fe-2">
                    <SiTailwindcss className="h-6 w-6 text-cyan-400" />
                </Container>
                <Container className="fe-3">
                    <FaReact className="h-8 w-8 text-blue-400" />
                </Container>
                <Container className="h-12 w-12 fe-4">
                    <SiNextdotjs className="h-6 w-6 text-white" />
                </Container>
                <Container className="h-8 w-8 fe-5">
                    <SiTypescript className="h-4 w-4 text-blue-500" />
                </Container>
            </div>
            <div className="h-40 w-px absolute top-20 m-auto z-40 bg-gradient-to-b from-transparent via-cyan-500 to-transparent animate-move">
                <div className="w-10 h-32 top-1/2 -translate-y-1/2 absolute -left-10">
                    <Sparkles />
                </div>
            </div>
        </div>
    );
};

const BackendSkeleton = () => {
    useFloatingAnimation("be");
    return (
        <div className="p-8 overflow-hidden h-full relative flex items-center justify-center">
            <div className="flex flex-row shrink-0 justify-center items-center gap-2">
                <Container className="h-8 w-8 be-1">
                    <FaPython className="h-4 w-4 text-yellow-400" />
                </Container>
                <Container className="h-12 w-12 be-2">
                    <SiDotnet className="h-6 w-6 text-purple-500" />
                </Container>
                <Container className="be-3">
                    <FaNodeJs className="h-8 w-8 text-green-500" />
                </Container>
                <Container className="h-12 w-12 be-4">
                    <SiPostgresql className="h-6 w-6 text-blue-400" />
                </Container>
                <Container className="h-8 w-8 be-5">
                    <FaDatabase className="h-4 w-4 text-emerald-400" />
                </Container>
            </div>
            <div className="h-40 w-px absolute top-20 m-auto z-40 bg-gradient-to-b from-transparent via-purple-500 to-transparent animate-move">
                <div className="w-10 h-32 top-1/2 -translate-y-1/2 absolute -left-10">
                    <Sparkles />
                </div>
            </div>
        </div>
    );
};

const DevOpsSkeleton = () => {
    useFloatingAnimation("ops");
    return (
        <div className="p-8 overflow-hidden h-full relative flex items-center justify-center">
            <div className="flex flex-row shrink-0 justify-center items-center gap-2">
                <Container className="h-8 w-8 ops-1">
                    <FaLinux className="h-4 w-4 text-yellow-500" />
                </Container>
                <Container className="h-12 w-12 ops-2">
                    <FaDocker className="h-6 w-6 text-blue-500" />
                </Container>
                <Container className="ops-3">
                    <FaAws className="h-8 w-8 text-orange-500" />
                </Container>
                <Container className="h-12 w-12 ops-4">
                    <SiKubernetes className="h-6 w-6 text-blue-600" />
                </Container>
                <Container className="h-8 w-8 ops-5">
                    <SiGithubactions className="h-4 w-4 text-white" />
                </Container>
            </div>
            <div className="h-40 w-px absolute top-20 m-auto z-40 bg-gradient-to-b from-transparent via-orange-500 to-transparent animate-move">
                <div className="w-10 h-32 top-1/2 -translate-y-1/2 absolute -left-10">
                    <Sparkles />
                </div>
            </div>
        </div>
    );
};

const CertificationsSkeleton = () => {
    useFloatingAnimation("cert");
    return (
        <div className="p-8 overflow-hidden h-full relative flex items-center justify-center">
            <div className="flex flex-row shrink-0 justify-center items-center gap-2">
                <Container className="h-8 w-8 cert-1">
                    <VscAzure className="h-4 w-4 text-blue-500" />
                </Container>
                <Container className="h-12 w-12 cert-2">
                    <div className="text-[10px] font-bold text-center leading-tight">AI<br />102</div>
                </Container>
                <Container className="cert-3">
                    <VscAzure className="h-8 w-8 text-blue-400" />
                </Container>
                <Container className="h-12 w-12 cert-2">
                    <div className="text-[10px] font-bold text-center leading-tight">AI<br />900</div>
                </Container>
                <Container className="h-8 w-8 cert-1">
                    <div className="text-[8px] font-bold text-center leading-tight">AZ<br />900</div>
                </Container>
            </div>
            <div className="h-40 w-px absolute top-20 m-auto z-40 bg-gradient-to-b from-transparent via-blue-500 to-transparent animate-move">
                <div className="w-10 h-32 top-1/2 -translate-y-1/2 absolute -left-10">
                    <Sparkles />
                </div>
            </div>
        </div>
    );
};
