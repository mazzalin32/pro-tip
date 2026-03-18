'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';

export function ParallaxQuote() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const bgY = useTransform(scrollYProgress, [0, 1], ['-18%', '18%']);
    const textY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

    return (
        <section ref={ref} className="relative py-32 overflow-hidden my-4">
            {/* Parallax background layer */}
            <motion.div
                style={{ y: bgY }}
                className="absolute inset-0 -z-10 pointer-events-none"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/6 via-transparent to-accent/8" />
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[320px] rounded-full blur-[100px] opacity-15"
                    style={{ backgroundColor: 'var(--particle-color)' }}
                />
            </motion.div>

            {/* Decorative floats */}
            <div className="absolute left-[7%] top-1/4 text-5xl opacity-10 animate-float select-none">🌸</div>
            <div className="absolute right-[7%] bottom-1/4 text-5xl opacity-10 animate-float select-none" style={{ animationDelay: '1.5s' }}>🦋</div>
            <div className="absolute right-[20%] top-[15%] text-3xl opacity-8 animate-float select-none" style={{ animationDelay: '0.8s' }}>✨</div>

            {/* Quote text — slight counter-parallax */}
            <motion.div style={{ y: textY }} className="max-w-3xl mx-auto px-6 text-center">
                <ScrollReveal>
                    <p className="text-muted-foreground/30 text-5xl font-serif mb-4 leading-none select-none">&ldquo;</p>
                    <blockquote className="text-2xl md:text-4xl font-serif text-foreground/85 leading-relaxed italic">
                        She is not like anyone else.
                        <br className="hidden md:block" />
                        She is the rare kind —
                        <br className="hidden md:block" />
                        <span className="text-shimmer not-italic font-medium">the kind that stays.</span>
                    </blockquote>
                    <p
                        className="text-muted-foreground/30 text-5xl font-serif mt-3 leading-none select-none inline-block"
                        style={{ transform: 'rotate(180deg)' }}
                    >
                        &ldquo;
                    </p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] mt-6">
                        — Written just for you
                    </p>
                </ScrollReveal>
            </motion.div>
        </section>
    );
}
