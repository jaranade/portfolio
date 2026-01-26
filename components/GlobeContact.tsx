"use client";
import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
    ssr: false,
});

export default function GlobeContact() {
    const globeConfig = {
        pointSize: 4,
        globeColor: "#000000",
        showAtmosphere: true,
        atmosphereColor: "#FFFFFF",
        atmosphereAltitude: 0.1,
        emissive: "#062056",
        emissiveIntensity: 0.1,
        shininess: 0.9,
        polygonColor: "rgba(255,255,255,0.7)",
        ambientLight: "#38bdf8",
        directionalLeftLight: "#ffffff",
        directionalTopLight: "#ffffff",
        pointLight: "#ffffff",
        arcTime: 1000,
        arcLength: 0.9,
        rings: 1,
        maxRings: 3,
        initialPosition: { lat: 20, lng: 0 },
        autoRotate: true,
        autoRotateSpeed: 0.5,
    };
    const colors = ["#06b6d4", "#3b82f6", "#6366f1"];

    // Custom arcs focusing on California and India
    const sampleArcs = [
        {
            order: 1,
            startLat: 34.0522, // Los Angeles, CA
            startLng: -118.2437,
            endLat: 17.6868,   // Visakhapatnam, India
            endLng: 83.2185,
            arcAlt: 0.4,
            color: colors[0],
        },
        {
            order: 1, // Return path
            startLat: 17.6868,   // Visakhapatnam, India
            startLng: 83.2185,
            endLat: 34.0522, // Los Angeles, CA
            endLng: -118.2437,
            arcAlt: 0.4,
            color: colors[2],
        },
        {
            order: 2, // New Delhi connection
            startLat: 34.0522,
            startLng: -118.2437,
            endLat: 28.6139,  // New Delhi
            endLng: 77.2090,
            arcAlt: 0.5,
            color: colors[1],
        },
    ];

    return (
        <div className="flex flex-row items-center justify-center py-20 min-h-[30rem] h-auto md:h-auto dark:bg-transparent bg-transparent relative w-full">
            <div className="max-w-7xl mx-auto w-full relative overflow-hidden h-[30rem] md:h-[40rem] px-4">
                <div className="absolute w-full bottom-0 inset-x-0 h-40 bg-gradient-to-b pointer-events-none select-none from-transparent dark:to-transparent to-transparent z-40" />
                <div className="absolute w-full -bottom-20 h-full md:h-full z-10">
                    <World data={sampleArcs} globeConfig={globeConfig} />
                </div>
            </div>
        </div>
    );
}
