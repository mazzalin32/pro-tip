'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

const TAGS = ['Daughter of God', 'Dreamer', 'Kind Soul', 'Bookworm', 'Sunshine', 'Unstoppable'];

const TRAITS = [
    { emoji: '🙏', text: 'Rooted in faith' },
    { emoji: '🌸', text: 'Gentle in spirit' },
    { emoji: '📚', text: 'Always learning' },
    { emoji: '💛', text: 'Radiantly kind' },
    { emoji: '🦋', text: 'Free in her soul' },
    { emoji: '✨', text: 'Born to shine' },
];

export function ProfileHero() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

    return (
        <section ref={ref} className="relative px-6 pt-40 pb-20 max-w-4xl mx-auto overflow-hidden">
            {/* Ambient glows */}
            <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20" style={{ background: 'radial-gradient(circle, var(--glow), transparent)' }} />

            <motion.div style={{ y: textY }} className="flex flex-col items-center text-center">

                {/* ── Portrait ── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.1, delay: 0.2, type: 'spring', damping: 16 }}
                    className="relative mb-8"
                >
                    {/* Outer spinning accent ring */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border border-primary/25 scale-[1.18]"
                    />
                    {/* Counter dashed ring */}
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border border-dashed border-accent/30 scale-[1.32]"
                    />
                    {/* Pulse glow */}
                    <motion.div
                        animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.04, 0.18] }}
                        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute inset-0 rounded-full bg-primary/20 scale-[1.45]"
                    />

                    {/* The portrait itself */}
                    <motion.div
                        style={{ scale: imgScale }}
                        className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden ring-2 ring-white/10 shadow-2xl"
                    >
                        <Image
                            src="/images/2.jpeg"
                            alt="Igabe Agasaro Claudette"
                            fill
                            sizes="(min-width: 768px) 176px, 144px"
                            className="object-cover"
                            priority
                        />
                    </motion.div>

                    {/* Floating mini emojis around portrait */}
                    {[
                        { e: '🌸', top: '-14%', left: '-10%', delay: '0s' },
                        { e: '✨', top: '-18%', right: '-8%', delay: '0.8s' },
                        { e: '🦋', bottom: '-10%', left: '-12%', delay: '1.5s' },
                        { e: '💛', bottom: '-6%', right: '-14%', delay: '2.2s' },
                    ].map((f) => (
                        <div
                            key={f.e}
                            className="absolute text-xl animate-float pointer-events-none select-none"
                            style={{ top: f.top, left: (f as any).left, right: (f as any).right, bottom: f.bottom, animationDelay: f.delay }}
                        >
                            {f.e}
                        </div>
                    ))}
                </motion.div>

                {/* ── Name ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.55 }}
                    className="mb-2"
                >
                    <h1 className="text-4xl md:text-6xl font-serif text-shimmer leading-tight tracking-tight">
                        Igabe Agasaro
                    </h1>
                    <p className="text-2xl md:text-3xl font-serif text-foreground/70 italic tracking-wide mt-1">
                        Claudette
                    </p>
                </motion.div>

                {/* ── Primary tagline ── */}
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.75 }}
                    className="text-sm md:text-base text-primary/80 tracking-[0.25em] uppercase font-medium mb-6"
                >
                    ✝ Daughter of God &nbsp;·&nbsp; Light of Her World
                </motion.p>

                {/* ── Tag pills ── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.95 }}
                    className="flex flex-wrap justify-center gap-2 mb-8"
                >
                    {TAGS.map((tag, i) => (
                        <motion.span
                            key={tag}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.95 + i * 0.07, type: 'spring', stiffness: 220 }}
                            whileHover={{ scale: 1.08, y: -2 }}
                            className="px-4 py-1.5 rounded-full glass text-xs font-medium text-foreground/80 cursor-default select-none"
                        >
                            {tag}
                        </motion.span>
                    ))}
                </motion.div>

                {/* ── Bio ── */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1.1 }}
                    className="max-w-xl text-foreground/55 font-light text-base md:text-lg leading-relaxed mb-10"
                >
                    She walks through this world with quiet grace and a heart that loves without limits.
                    Faithful, warm, and endlessly curious — every room she enters feels a little brighter.
                    This little universe was built in her honour. 💛
                </motion.p>

                {/* ── Trait grid ── */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.25 }}
                    className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-lg mb-4"
                >
                    {TRAITS.map((t, i) => (
                        <motion.div
                            key={t.text}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.3 + i * 0.07 }}
                            whileHover={{ scale: 1.05, y: -3 }}
                            className="glass rounded-2xl px-4 py-3 flex items-center gap-3 cursor-default"
                        >
                            <span className="text-xl shrink-0">{t.emoji}</span>
                            <span className="text-xs text-foreground/70 font-light">{t.text}</span>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ── Signature divider ── */}
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 1.2, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
                    className="w-48 h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent mt-8"
                />
            </motion.div>
        </section>
    );
}
