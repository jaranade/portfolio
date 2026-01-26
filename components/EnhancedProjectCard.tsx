"use client"

import React, { useEffect, useRef, useCallback, useMemo } from 'react';
import './EnhancedProjectCard.css';
import { ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface EnhancedProjectCardProps {
    title: string;
    url: string;
    description: string;
    technologies: string[];
    image?: string;
    className?: string;
}

const clamp = (v: number, min = 0, max = 100): number => Math.min(Math.max(v, min), max);
const round = (v: number, precision = 3): number => parseFloat(v.toFixed(precision));
const adjust = (v: number, fMin: number, fMax: number, tMin: number, tMax: number): number =>
    round(tMin + ((tMax - tMin) * (v - fMin)) / (fMax - fMin));

const EnhancedProjectCard: React.FC<EnhancedProjectCardProps> = ({
    title,
    url,
    description,
    technologies,
    image,
    className = ''
}) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    const tiltEngine = useMemo(() => {
        let rafId: number | null = null;
        let running = false;
        let lastTs = 0;

        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;

        const DEFAULT_TAU = 0.14;
        const INITIAL_TAU = 0.6;
        let initialUntil = 0;

        const setVarsFromXY = (x: number, y: number) => {
            const card = cardRef.current;
            const wrap = wrapRef.current;
            if (!card || !wrap) return;

            const width = card.clientWidth || 1;
            const height = card.clientHeight || 1;

            const percentX = clamp((100 / width) * x);
            const percentY = clamp((100 / height) * y);

            const centerX = percentX - 50;
            const centerY = percentY - 50;

            const properties = {
                '--pointer-x': `${percentX}%`,
                '--pointer-y': `${percentY}%`,
                '--pointer-from-center': `${clamp(Math.hypot(percentY - 50, percentX - 50) / 50, 0, 1)}`,
                '--rotate-x': `${round(-(centerX / 8))}deg`,
                '--rotate-y': `${round(centerY / 6)}deg`
            } as Record<string, string>;

            for (const [k, v] of Object.entries(properties)) wrap.style.setProperty(k, v);
        };

        const step = (ts: number) => {
            if (!running) return;
            if (lastTs === 0) lastTs = ts;
            const dt = (ts - lastTs) / 1000;
            lastTs = ts;

            const tau = ts < initialUntil ? INITIAL_TAU : DEFAULT_TAU;
            const k = 1 - Math.exp(-dt / tau);

            currentX += (targetX - currentX) * k;
            currentY += (targetY - currentY) * k;

            setVarsFromXY(currentX, currentY);

            const stillFar = Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05;

            if (stillFar || document.hasFocus()) {
                rafId = requestAnimationFrame(step);
            } else {
                running = false;
                lastTs = 0;
                if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            }
        };

        const start = () => {
            if (running) return;
            running = true;
            lastTs = 0;
            rafId = requestAnimationFrame(step);
        };

        return {
            setTarget(x: number, y: number) {
                targetX = x;
                targetY = y;
                start();
            },
            toCenter() {
                const card = cardRef.current;
                if (!card) return;
                this.setTarget(card.clientWidth / 2, card.clientHeight / 2);
            },
            cancel() {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = null;
                running = false;
                lastTs = 0;
            }
        };
    }, []);

    const handlePointerMove = useCallback(
        (event: PointerEvent) => {
            const card = cardRef.current;
            if (!card || !tiltEngine) return;
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            tiltEngine.setTarget(x, y);
        },
        [tiltEngine]
    );

    const handlePointerEnter = useCallback(
        (event: PointerEvent) => {
            const card = cardRef.current;
            if (!card || !tiltEngine) return;
            card.classList.add('active');
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            tiltEngine.setTarget(x, y);
        },
        [tiltEngine]
    );

    const handlePointerLeave = useCallback(() => {
        const card = cardRef.current;
        if (!card || !tiltEngine) return;
        card.classList.remove('active');
        tiltEngine.toCenter();
    }, [tiltEngine]);

    useEffect(() => {
        const card = cardRef.current;
        if (!card || !tiltEngine) return;

        const pointerMoveHandler = handlePointerMove as EventListener;
        const pointerEnterHandler = handlePointerEnter as EventListener;
        const pointerLeaveHandler = handlePointerLeave as EventListener;

        card.addEventListener('pointerenter', pointerEnterHandler);
        card.addEventListener('pointermove', pointerMoveHandler);
        card.addEventListener('pointerleave', pointerLeaveHandler);

        return () => {
            card.removeEventListener('pointerenter', pointerEnterHandler);
            card.removeEventListener('pointermove', pointerMoveHandler);
            card.removeEventListener('pointerleave', pointerLeaveHandler);
            tiltEngine.cancel();
        };
    }, [tiltEngine, handlePointerMove, handlePointerEnter, handlePointerLeave]);

    return (
        <div ref={wrapRef} className={`epc-wrapper ${className}`.trim()}>
            <div className="epc-glow" />
            <div ref={cardRef} className="epc-card">
                <div className="epc-shine" />
                <div className="epc-content">
                    {image ? (
                        <div className="epc-image">
                            <img src={image} alt={title} />
                        </div>
                    ) : (
                        <div className="epc-gradient-placeholder" />
                    )}

                    <div className="epc-info">
                        <h3 className="epc-title">{title}</h3>
                        <p className="epc-description">{description}</p>

                        <div className="epc-technologies">
                            {technologies.map((tech, index) => (
                                <Badge key={index} variant="secondary" className="bg-primary/10 text-primary text-xs">
                                    {tech}
                                </Badge>
                            ))}
                        </div>

                        <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="epc-button"
                        >
                            Visit Site
                            <ExternalLink className="w-4 h-4 ml-2" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EnhancedProjectCard;
