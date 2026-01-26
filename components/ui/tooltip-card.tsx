"use client";
import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

export const Tooltip = ({
    content,
    children,
    containerClassName,
}: {
    content: string | React.ReactNode;
    children: React.ReactNode;
    containerClassName?: string;
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const [mouse, setMouse] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
    const [position, setPosition] = useState<{ x: number; y: number }>({
        x: 0,
        y: 0,
    });
    const contentRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const calculatePosition = (mouseX: number, mouseY: number) => {
        if (typeof window === 'undefined') return { x: 0, y: 0 };
        if (!contentRef.current || !containerRef.current)
            return { x: mouseX + 12, y: mouseY + 12 };

        const tooltip = contentRef.current;
        const container = containerRef.current;
        const containerRect = container.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // Get tooltip dimensions
        const tooltipWidth = 240;
        const tooltipHeight = tooltip.scrollHeight;

        // Calculate absolute position relative to viewport
        const absoluteX = containerRect.left + mouseX;
        const absoluteY = containerRect.top + mouseY;

        let finalX = mouseX + 12;
        let finalY = mouseY + 12;

        // Check if tooltip goes beyond right edge
        if (absoluteX + 12 + tooltipWidth > viewportWidth) {
            finalX = mouseX - tooltipWidth - 12;
        }

        // Check if tooltip goes beyond left edge
        if (absoluteX + finalX < 0) {
            finalX = -containerRect.left + 12;
        }

        // Check if tooltip goes beyond bottom edge
        if (absoluteY + 12 + tooltipHeight > viewportHeight) {
            finalY = mouseY - tooltipHeight - 12;
        }

        // Check if tooltip goes beyond top edge
        if (absoluteY + finalY < 0) {
            finalY = -containerRect.top + 12;
        }

        return { x: finalX, y: finalY };
    };

    const updateMousePosition = (mouseX: number, mouseY: number) => {
        setMouse({ x: mouseX, y: mouseY });
        const newPosition = calculatePosition(mouseX, mouseY);
        setPosition(newPosition);
    };

    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
        setIsVisible(true);
        const rect = e.currentTarget.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        updateMousePosition(mouseX, mouseY);
    };

    const handleMouseLeave = () => {
        setIsVisible(false);
        setMouse({ x: 0, y: 0 });
        setPosition({ x: 0, y: 0 });
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isVisible) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        updateMousePosition(mouseX, mouseY);
    };

    return (
        <div
            ref={containerRef}
            className={cn("relative inline-block", containerClassName)}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
        >
            {children}
            {isVisible && (
                <div
                    className="pointer-events-none absolute z-50 min-w-[15rem] overflow-hidden rounded-md border border-transparent bg-white shadow-sm ring-1 shadow-black/5 ring-black/5 dark:bg-zinc-900 dark:shadow-white/10 dark:ring-white/5 border-zinc-800 transition-opacity duration-200"
                    style={{
                        top: position.y,
                        left: position.x,
                    }}
                >
                    <div
                        ref={contentRef}
                        className="p-2 text-sm text-neutral-600 md:p-4 dark:text-neutral-300"
                    >
                        {content}
                    </div>
                </div>
            )}
        </div>
    );
};
