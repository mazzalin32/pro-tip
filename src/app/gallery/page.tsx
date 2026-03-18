'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowLeft, Heart } from 'lucide-react';
import Link from 'next/link';

interface MediaItem {
    id: string;
    url: string;
    type: 'image' | 'video';
    caption?: string;
}

/* ── All images from the update-image folder ── */
const LOCAL_MEDIA: MediaItem[] = [
    { id: '1', url: '/images/1.PNG', type: 'image', caption: 'Portrait' },
    { id: '2', url: '/images/2.jpeg', type: 'image', caption: 'Sunshine & braids' },
    { id: '3', url: '/images/2 - Copy.jpeg', type: 'image', caption: 'Golden hour' },
    { id: '4', url: '/images/3.jpeg', type: 'image', caption: 'Heart hands' },
    { id: '5', url: '/images/4 - Copy.PNG', type: 'image', caption: 'Eyes closed glow' },
    { id: '6', url: '/images/5.webp', type: 'image', caption: 'Side profile' },
    { id: '7', url: '/images/6.jpg', type: 'image', caption: 'Red glow' },
    { id: '8', url: '/images/7.jpg', type: 'image', caption: 'Baby Claudette' },
    { id: '9', url: '/images/9.jpg', type: 'image', caption: 'White elegance' },
    { id: '10', url: '/images/WhatsApp Image 2026-03-01 at 14.18.31.jpeg', type: 'image', caption: 'Sweet moment' },
];

/* Preset aspect ratios for a balanced masonry feel */
const ASPECTS = [
    'aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-square',
    'aspect-[4/5]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[3/4]',
];

export default function GalleryPage() {
    const media = LOCAL_MEDIA;
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [liked, setLiked] = useState<Set<string>>(new Set());

    const navigate = useCallback((dir: -1 | 1) => {
        setSelectedIndex(prev => {
            if (prev === null) return null;
            const next = prev + dir;
            return next >= 0 && next < media.length ? next : prev;
        });
    }, [media.length]);

    useEffect(() => {
        if (selectedIndex === null) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedIndex(null);
            if (e.key === 'ArrowLeft') navigate(-1);
            if (e.key === 'ArrowRight') navigate(1);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [selectedIndex, navigate]);

    const toggleLike = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setLiked(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    return (
        <main className="min-h-screen relative" style={{ background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))' }}>

            {/* ── Header ── */}
            <header className="sticky top-0 z-30 glass border-b border-primary/10">
                <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowLeft size={16} />
                        <span className="text-xs tracking-wide">Back</span>
                    </Link>
                    <h1 className="text-sm font-serif text-foreground tracking-wide">Her Gallery</h1>
                    <span className="text-xs text-muted-foreground/60">{media.length} photos</span>
                </div>
            </header>

            {/* ── Hero ── */}
            <div className="text-center pt-12 pb-8 px-4">
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[0.6rem] uppercase tracking-[0.35em] text-muted-foreground/60 mb-3"
                >
                    ✨ A Personal Collection ✨
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl md:text-5xl font-serif text-gradient mb-3"
                >
                    Gallery
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="text-muted-foreground/50 font-light text-sm max-w-sm mx-auto"
                >
                    Beautiful memories, frozen in time
                </motion.p>
                <div className="mt-5 flex items-center justify-center gap-1.5">
                    <span className="inline-block w-14 h-px bg-gradient-to-r from-transparent to-emerald-500/25" />
                    <span className="text-emerald-500/30 text-[0.55rem]">✿</span>
                    <span className="inline-block w-14 h-px bg-gradient-to-l from-transparent to-emerald-500/25" />
                </div>
            </div>

            {/* ── Photo Grid ── */}
            <div className="max-w-5xl mx-auto px-4 pb-20">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                    {media.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 24, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: i * 0.06, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="group relative rounded-xl overflow-hidden cursor-pointer"
                            onClick={() => setSelectedIndex(i)}
                        >
                            {/* Photo container with controlled aspect ratio */}
                            <div className={`relative ${ASPECTS[i % ASPECTS.length]} overflow-hidden bg-foreground/5`}>
                                <img
                                    src={item.url}
                                    alt={item.caption || ''}
                                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                                    loading="lazy"
                                    draggable={false}
                                />

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                                {/* Heart button */}
                                <button
                                    className="absolute top-2 right-2 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm bg-black/20 hover:bg-black/40"
                                    onClick={(e) => toggleLike(item.id, e)}
                                >
                                    <Heart
                                        size={13}
                                        className={`transition-colors ${liked.has(item.id) ? 'fill-red-400 text-red-400' : 'text-white/80'}`}
                                    />
                                </button>

                                {/* Caption on hover */}
                                <div className="absolute bottom-0 left-0 right-0 p-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                                    <p className="text-white/85 text-[0.65rem] font-light tracking-wide">
                                        {item.caption || 'A beautiful memory'}
                                    </p>
                                </div>
                            </div>

                            {/* Subtle border frame */}
                            <div className="absolute inset-0 rounded-xl ring-1 ring-white/[0.06] group-hover:ring-white/[0.12] transition-all duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* ── Lightbox ── */}
            <AnimatePresence>
                {selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-50 flex items-center justify-center"
                        onClick={() => setSelectedIndex(null)}
                    >
                        {/* Backdrop */}
                        <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" />

                        {/* Close */}
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute top-4 right-4 z-20 p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all"
                        >
                            <X size={18} />
                        </button>

                        {/* Previous */}
                        {selectedIndex > 0 && (
                            <button
                                onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all"
                            >
                                <ChevronLeft size={20} />
                            </button>
                        )}

                        {/* Next */}
                        {selectedIndex < media.length - 1 && (
                            <button
                                onClick={(e) => { e.stopPropagation(); navigate(1); }}
                                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all"
                            >
                                <ChevronRight size={20} />
                            </button>
                        )}

                        {/* Image */}
                        <motion.div
                            key={selectedIndex}
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="relative z-10 max-w-4xl max-h-[85vh] mx-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={media[selectedIndex].url}
                                alt={media[selectedIndex].caption || ''}
                                className="max-h-[82vh] max-w-full object-contain rounded-xl shadow-2xl"
                            />
                        </motion.div>

                        {/* Bottom bar */}
                        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
                            <span className="text-white/40 text-xs font-light tracking-wide">
                                {media[selectedIndex].caption}
                            </span>
                            <span className="text-white/20 text-[0.6rem] tracking-widest">
                                {selectedIndex + 1} / {media.length}
                            </span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Footer ── */}
            <footer className="py-8 text-center border-t border-primary/5">
                <p className="text-muted-foreground/40 font-light text-xs">
                    Made with 💕 just for you
                </p>
            </footer>
        </main>
    );
}
