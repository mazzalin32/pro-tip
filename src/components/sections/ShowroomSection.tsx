'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ImageIcon, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ScrollReveal } from '@/components/ScrollReveal';

/* ── Only the pictures from the images folder ── */
const SHOWROOM = [
    { src: '/images/1.PNG',                                          alt: 'Portrait' },
    { src: '/images/2.jpeg',                                         alt: 'Sunshine & braids' },
    { src: '/images/2 - Copy.jpeg',                                  alt: 'Golden hour' },
    { src: '/images/3.jpeg',                                         alt: 'Us — heart hands' },
    { src: '/images/4 - Copy.PNG',                                   alt: 'Spotlight — eyes closed' },
    { src: '/images/5.webp',                                         alt: 'Spotlight — side profile' },
    { src: '/images/6.jpg',                                          alt: 'Red glow' },
    { src: '/images/7.jpg',                                          alt: 'Baby Claudette' },
    { src: '/images/9.jpg',                                          alt: 'White elegance' },
    { src: '/images/WhatsApp Image 2026-03-01 at 14.18.31.jpeg',    alt: 'Living room queen' },
];

/* Subtle per-card rotations so the layout feels hand-placed */
const ROTATIONS = [-2.2, 1.8, -1, 2.5, -1.6, 1.2, -2.8, 1.5, -0.8, 2];

/* Corner botanical accents — one per card, positioned differently */
const BOTANICALS: { emoji: string; pos: string }[] = [
    { emoji: '🌿', pos: '-top-2.5 -left-2.5' },
    { emoji: '🌸', pos: '-top-2 -right-2' },
    { emoji: '🍃', pos: '-bottom-2 -left-2' },
    { emoji: '🌷', pos: '-top-2 -right-2.5' },
    { emoji: '🌺', pos: '-bottom-2 -right-2' },
    { emoji: '🌿', pos: '-bottom-2.5 -left-2' },
    { emoji: '🌻', pos: '-top-2 -left-2' },
    { emoji: '🌸', pos: '-bottom-2 -right-2.5' },
    { emoji: '🍃', pos: '-top-2.5 -right-2' },
    { emoji: '🌷', pos: '-bottom-2.5 -left-2.5' },
];

export function ShowroomSection() {
    const [selected, setSelected] = useState<number | null>(null);
    const [hidden, setHidden] = useState<Set<number>>(new Set());
    const visible = SHOWROOM.filter((_, i) => !hidden.has(i));

    const navigate = (dir: -1 | 1) => {
        if (selected === null) return;
        const next = selected + dir;
        if (next >= 0 && next < visible.length) setSelected(next);
    };

    useEffect(() => {
        if (selected === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelected(null);
            if (e.key === 'ArrowLeft') navigate(-1);
            if (e.key === 'ArrowRight') navigate(1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    });

    return (
        <section id="memories" className="relative py-20 px-4 sm:px-6 max-w-6xl mx-auto overflow-hidden">

            {/* ── Floating garden backdrop ── */}
            <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
                {['🌿', '🍃', '🌸', '🌺', '🌻', '🌷'].map((e, i) => (
                    <span
                        key={i}
                        className="absolute text-2xl md:text-3xl opacity-[0.07] animate-float"
                        style={{
                            top: `${10 + i * 15}%`,
                            left: i % 2 === 0 ? `${3 + i * 4}%` : undefined,
                            right: i % 2 !== 0 ? `${3 + i * 3}%` : undefined,
                            animationDuration: `${8 + i * 2}s`,
                            animationDelay: `${i * 0.7}s`,
                        }}
                    >
                        {e}
                    </span>
                ))}
            </div>

            {/* ── Header ── */}
            <ScrollReveal>
                <div className="text-center mb-14 relative">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <span className="text-lg opacity-40">🌿</span>
                        <p className="text-[0.62rem] uppercase tracking-[0.35em] text-muted-foreground">
                            My Garden of Moments
                        </p>
                        <span className="text-lg opacity-40 -scale-x-100">🌿</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif text-gradient mb-3">Showroom</h2>
                    <p className="text-muted-foreground font-light text-sm max-w-xs mx-auto">
                        Each picture, a flower in the garden of us
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-1.5">
                        <span className="inline-block w-14 h-px bg-gradient-to-r from-transparent to-emerald-500/30" />
                        <span className="text-emerald-500/40 text-[0.65rem]">✿</span>
                        <span className="inline-block w-14 h-px bg-gradient-to-l from-transparent to-emerald-500/30" />
                    </div>
                </div>
            </ScrollReveal>

            {/* ── Garden Photo Grid ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-7 sm:gap-8 lg:gap-9">
                {SHOWROOM.map((img, i) => {
                    if (hidden.has(i)) return null;
                    const visibleIdx = visible.findIndex(v => v.src === img.src);
                    const rot = ROTATIONS[i];
                    const bot = BOTANICALS[i];

                    return (
                        <ScrollReveal key={img.src}>
                            <motion.div
                                initial={{ opacity: 0, y: 35, rotate: rot }}
                                whileInView={{ opacity: 1, y: 0, rotate: rot }}
                                whileHover={{
                                    rotate: 0,
                                    y: -10,
                                    scale: 1.04,
                                    transition: { type: 'spring', stiffness: 260, damping: 20 },
                                }}
                                viewport={{ once: true, margin: '-30px' }}
                                transition={{
                                    delay: i * 0.07,
                                    duration: 0.65,
                                    ease: [0.25, 0.46, 0.45, 0.94],
                                }}
                                className="group cursor-pointer"
                                onClick={() => setSelected(visibleIdx)}
                            >
                                {/* ── Garden frame ── */}
                                <div className="relative p-2 sm:p-2.5 rounded-xl bg-gradient-to-br from-white/90 via-amber-50/70 to-stone-100/80 dark:from-white/[0.07] dark:via-emerald-950/20 dark:to-stone-900/30 shadow-lg shadow-stone-400/10 dark:shadow-black/30 ring-1 ring-stone-200/60 dark:ring-white/[0.08] transition-all duration-500 group-hover:shadow-xl group-hover:shadow-emerald-700/10 dark:group-hover:shadow-emerald-500/[0.08] group-hover:ring-emerald-400/30 dark:group-hover:ring-emerald-500/25">

                                    {/* Botanical corner accent */}
                                    <span
                                        className={`absolute ${bot.pos} text-sm opacity-0 group-hover:opacity-60 transition-all duration-500 pointer-events-none select-none z-10`}
                                    >
                                        {bot.emoji}
                                    </span>

                                    {/* Bottom flower accent (opposite corner) */}
                                    <span
                                        className={`absolute ${i % 2 === 0 ? '-bottom-1.5 -right-1.5' : '-bottom-1.5 -left-1.5'} text-xs opacity-0 group-hover:opacity-40 transition-all duration-700 delay-100 pointer-events-none select-none z-10`}
                                    >
                                        ❀
                                    </span>

                                    {/* ── Photo ── */}
                                    <div className="relative overflow-hidden rounded-lg aspect-[3/4]">
                                        <img
                                            src={img.src}
                                            alt={img.alt}
                                            className="w-full h-full object-cover transition-transform duration-700 will-change-transform group-hover:scale-[1.06]"
                                            loading={i < 4 ? 'eager' : 'lazy'}
                                            draggable={false}
                                            onError={() => setHidden(prev => new Set([...prev, i]))}
                                        />
                                        {/* Inner vignette */}
                                        <div className="absolute inset-0 rounded-lg shadow-[inset_0_0_30px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_0_30px_rgba(0,0,0,0.15)] pointer-events-none" />
                                        {/* Hover bloom */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/25 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
                                        {/* View pill */}
                                        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                                            <span className="text-white/90 text-[0.58rem] uppercase tracking-[0.15em] backdrop-blur-md bg-black/30 px-3 py-1 rounded-full">
                                                View
                                            </span>
                                        </div>
                                    </div>

                                    {/* ── Garden label ── */}
                                    <p className="mt-1.5 text-center text-[0.58rem] text-muted-foreground/60 font-light tracking-wide truncate leading-relaxed">
                                        {img.alt}
                                    </p>
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    );
                })}
            </div>

            {/* ── Gallery CTA ── */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex justify-center mt-14"
            >
                <Link
                    href="/gallery"
                    className="group flex items-center gap-2.5 px-7 py-3 rounded-full glass border border-emerald-500/20 text-sm text-foreground/70 hover:text-foreground hover:border-emerald-500/50 transition-all hover:shadow-[0_0_24px_rgba(16,185,129,0.12)] duration-300"
                >
                    <ImageIcon size={14} />
                    View All Photos &amp; Videos
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
            </motion.div>

            {/* ── Lightbox ── */}
            <AnimatePresence>
                {selected !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center"
                        onClick={() => setSelected(null)}
                    >
                        <button
                            className="absolute top-4 right-4 z-10 p-2.5 rounded-full glass text-white hover:bg-white/10 transition-colors"
                            onClick={() => setSelected(null)}
                        >
                            <X size={20} />
                        </button>

                        {selected > 0 && (
                            <button
                                className="absolute left-4 p-2.5 rounded-full glass text-white hover:bg-white/10 transition-colors"
                                onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                            >
                                <ChevronLeft size={22} />
                            </button>
                        )}

                        {selected < visible.length - 1 && (
                            <button
                                className="absolute right-4 p-2.5 rounded-full glass text-white hover:bg-white/10 transition-colors"
                                onClick={(e) => { e.stopPropagation(); navigate(1); }}
                            >
                                <ChevronRight size={22} />
                            </button>
                        )}

                        <motion.img
                            key={selected}
                            initial={{ scale: 0.88, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.88, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                            src={visible[selected].src}
                            alt={visible[selected].alt}
                            className="max-h-[85vh] max-w-[85vw] object-contain rounded-2xl shadow-2xl ring-1 ring-white/10"
                            onClick={(e) => e.stopPropagation()}
                        />

                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
                            <span className="text-white/50 text-[0.65rem] tracking-wide">{visible[selected].alt}</span>
                            <span className="text-white/30 text-xs tracking-widest">
                                {selected + 1} / {visible.length}
                            </span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
