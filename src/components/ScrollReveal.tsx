'use client';

import { useRef, ReactNode } from 'react';
import { motion, useInView, Variants } from 'framer-motion';

interface ScrollRevealProps {
    children: ReactNode;
    className?: string;
    direction?: 'up' | 'down' | 'left' | 'right';
    delay?: number;
    duration?: number;
    once?: boolean;
}

export function ScrollReveal({
    children,
    className = '',
    direction = 'up',
    delay = 0,
    duration = 0.8,
    once = true,
}: ScrollRevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once, margin: '-50px' });

    const offsets: Record<string, { x: number; y: number }> = {
        up: { x: 0, y: 60 },
        down: { x: 0, y: -60 },
        left: { x: 60, y: 0 },
        right: { x: -60, y: 0 },
    };

    const variants: Variants = {
        hidden: {
            opacity: 0,
            x: offsets[direction].x,
            y: offsets[direction].y,
            filter: 'blur(10px)',
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                duration,
                delay,
                ease: [0.2, 0.65, 0.3, 0.9],
            },
        },
    };

    return (
        <motion.div
            ref={ref}
            variants={variants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className={className}
        >
            {children}
        </motion.div>
    );
}
