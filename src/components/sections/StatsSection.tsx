'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';

const STATS = [
    { emoji: '☀️', value: 24, suffix: '', label: 'Years of Sunshine' },
    { emoji: '📚', value: 100, suffix: '+', label: 'Books Devoured' },
    { emoji: '☕', value: 1000, suffix: '+', label: 'Cups of Tea' },
    { emoji: '🌍', value: 3, suffix: '', label: 'Countries Explored' },
    { emoji: '💛', value: 1, suffix: '', label: 'Best Friend, Forever' },
];

function AnimatedNumber({ to, suffix }: { to: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const [val, setVal] = useState(0);

    useEffect(() => {
        if (!inView) return;
        let current = 0;
        const steps = 50;
        const increment = to / steps;
        const interval = setInterval(() => {
            current += increment;
            if (current >= to) {
                setVal(to);
                clearInterval(interval);
            } else {
                setVal(Math.floor(current));
            }
        }, 25);
        return () => clearInterval(interval);
    }, [inView, to]);

    return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

export function StatsSection() {
    return (
        <section className="py-16 px-6 max-w-5xl mx-auto">
            <ScrollReveal>
                <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground text-center mb-10">
                    By the Numbers
                </p>
            </ScrollReveal>
            <div className="flex flex-wrap justify-center gap-5">
                {STATS.map((s, i) => (
                    <ScrollReveal key={s.label} delay={i * 0.1}>
                        <motion.div
                            whileHover={{ scale: 1.06, y: -4 }}
                            transition={{ duration: 0.3 }}
                            className="glass rounded-2xl px-8 py-6 text-center min-w-[140px]"
                        >
                            <span className="text-4xl block mb-3">{s.emoji}</span>
                            <p className="text-3xl font-serif font-bold text-foreground">
                                <AnimatedNumber to={s.value} suffix={s.suffix} />
                            </p>
                            <p className="text-xs text-muted-foreground mt-1.5 font-light leading-snug">{s.label}</p>
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
