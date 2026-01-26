"use client";
import React from "react";
import { Timeline } from "@/components/ui/timeline";

export default function Experience() {
    const data = [
        {
            title: "2023 - 2025",
            content: (
                <div>
                    <h4 className="text-xl font-bold text-white mb-2">Software Engineer</h4>
                    <p className="text-zinc-400 text-sm mb-8">Parnasoft Technologies (Client: AVEVA Group Plc) • Remote</p>
                    <div className="text-zinc-300 text-sm md:text-base leading-relaxed space-y-4">
                        <p>
                            Specialized in distributed systems reliability for enterprise microservices. Focused on performance engineering, load testing, and fault simulation for on-premise platforms.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 marker:text-primary">
                            <li>Discovered critical load limits in distributed secret storage systems through systematic stress testing.</li>
                            <li>Validated WCF-to-gRPC protocol migration for real-time data streaming services, ensuring performance parity.</li>
                            <li>Integrated performance reliability test suites into CI/CD pipelines, <strong>reducing regression detection time by 40%</strong>.</li>
                            <li>Migrated automation framework from .NET Core to .NET 8, improving execution speed and stability.</li>
                            <li>Mentored 2 engineers on platform architecture and distributed testing methodologies.</li>
                            <li>Developed company website and internal tools using React, Next.js, and Tailwind CSS.</li>
                            <li>Built Azure OpenAI RAG chatbot for documentation retrieval.</li>
                        </ul>
                    </div>
                </div>
            ),
        },
        {
            title: "2022 - 2023",
            content: (
                <div>
                    <h4 className="text-xl font-bold text-white mb-2">Software Engineer Intern</h4>
                    <p className="text-zinc-400 text-sm mb-8">Parnasoft Technologies (Client: AVEVA Group Plc)</p>
                    <div className="text-zinc-300 text-sm md:text-base leading-relaxed space-y-4">
                        <p>
                            Validated industrial automation software and embedded runtimes.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 marker:text-primary">
                            <li>Validated HTML5-based web client (Mobile Access) deployment across diverse devices.</li>
                            <li>Tested embedded Python scripting integration, creating comprehensive automation coverage.</li>
                            <li>Deployed and validated IoT View runtime on Linux embedded devices under failover scenarios.</li>
                            <li>Tested native communication drivers (Modbus, OPC UA/DA, MQTT) and SQL database integrations.</li>
                        </ul>
                    </div>
                </div>
            ),
        },
        {
            title: "2020 - Present",
            content: (
                <div>
                    <h4 className="text-xl font-bold text-white mb-2">IT Consultant (Volunteer)</h4>
                    <p className="text-zinc-400 text-sm mb-8">Lebenshilfe School for Children with Special Needs • India</p>
                    <div className="text-zinc-300 text-sm md:text-base leading-relaxed space-y-4">
                        <p>
                            Managing digital presence and IT infrastructure on a pro bono basis.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 marker:text-primary">
                            <li>Designed and built the school website to improve communication with parents and community outreach.</li>
                            <li>Managing ongoing IT infrastructure and providing technical support.</li>
                        </ul>
                    </div>
                </div>
            ),
        },
        {
            title: "Education",
            content: (
                <div className="space-y-8">
                    <div>
                        <h4 className="text-xl font-bold text-white mb-2">Master of Science in Computational Data Science</h4>
                        <p className="text-primary text-sm font-semibold">University of California, Riverside</p>
                        <p className="text-zinc-500 text-xs">Sep 2025 - Expected 2027</p>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-white mb-2">Bachelor of Technology in Computer Science & Engineering</h4>
                        <p className="text-primary text-sm font-semibold">GITAM University</p>
                        <p className="text-zinc-500 text-xs">Jun 2019 - Jun 2023</p>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <section className="bg-black relative" id="experience">
            <Timeline data={data} />
        </section>
    );
}
