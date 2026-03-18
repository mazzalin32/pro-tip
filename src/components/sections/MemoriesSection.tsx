'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { X, ChevronLeft, ChevronRight, Heart, Play, ImageIcon } from 'lucide-react';

interface MediaItem {
    id: string;
    url: string;
    type: 'image' | 'video';
    caption?: string;
}

export function MemoriesSection() {
    const [media, setMedia] = useState<MediaItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
    const [starred, setStarred] = useState<Set<string>>(new Set());
    const heartIdRef = useRef(0);

    useEffect(() => {
        fetch('/api/media')
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
            .then(data => {
                if (Array.isArray(data)) {
                    setMedia(data);
                }
            })
            .catch(err => console.error('Failed to load media:', err))
            .finally(() => setIsLoading(false));
    }, []);

    const openModal = (index: number) => setSelectedIndex(index);
    const closeModal = () => setSelectedIndex(null);

    const navigate = (dir: -1 | 1) => {
        if (selectedIndex === null) return;
        const next = selectedIndex + dir;
        if (next >= 0 && next < media.length) setSelectedIndex(next);
    };

    const handleStar = async (e: React.MouseEvent, item: MediaItem) => {
        e.stopPropagation();
        // Floating heart animation
        const id = heartIdRef.current++;
        setHearts(prev => [...prev, { id, x: 8, y: 8 }]);
        setTimeout(() => setHearts(prev => prev.filter(h => h.id !== id)), 1500);

        if (starred.has(item.id)) return;
        setStarred(prev => new Set([...prev, item.id]));

        try {
            await fetch('/api/favorites', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    category: 'Memories',
                    title: item.caption || '\u2661 Memory',
                    imageUrl: item.url,
                }),
            });
            window.dispatchEvent(new Event('favorites-updated'));
        } catch { /* silent */ }
    };

    // Keyboard navigation
    useEffect(() => {
        if (selectedIndex === null) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowLeft') navigate(-1);
            if (e.key === 'ArrowRight') navigate(1);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    });

    // Masonry heights
    const heights = ['h-[280px]', 'h-[360px]', 'h-[320px]', 'h-[400px]', 'h-[300px]', 'h-[350px]', 'h-[380px]', 'h-[310px]'];

    if (!isLoading && media.length === 0) return null;

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto" id="memories">
            <ScrollReveal>
                <div className="text-center mb-16">
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">My Gallery</p>
                    <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-4">My Favorite Memories</h2>
                    <p className="text-muted-foreground font-light max-w-md mx-auto">
                        Every photo tells a story of my life. Click to relive these beautiful moments with me.
                    </p>
                    <div className="section-divider mt-8" />
                </div>
            </ScrollReveal>

            {/* Loading State */}
            {isLoading && (
                <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 animate-pulse">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className={`rounded-2xl bg-foreground/5 break-inside-avoid ${heights[i % heights.length]}`} />
                    ))}
                </div>
            )}

            {/* Masonry Grid */}
            {!isLoading && media.length > 0 && (
                <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                    {media.map((item, i) => (
                        <ScrollReveal key={item.id} delay={i * 0.08} direction={i % 2 === 0 ? 'up' : 'left'}>
                            <motion.div
                                className={`relative group cursor-pointer rounded-2xl overflow-hidden ${heights[i % heights.length]} break-inside-avoid photo-card-3d`}
                                onClick={() => openModal(i)}
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                            >
                                <img
                                    src={item.url}
                                    alt={item.caption || ''}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    loading="lazy"
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                {/* Caption */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                    <p className="text-white/90 text-sm font-light">{item.caption}</p>
                                </div>
                                {/* Heart button */}
                                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative">
                                    <button
                                        onClick={(e) => handleStar(e, item)}
                                        className="p-2 rounded-full glass text-primary hover:text-accent transition-colors"
                                        aria-label="Save to favorites"
                                    >
                                        <Heart size={16} className={starred.has(item.id) ? 'fill-rose-400 text-rose-400' : ''} />
                                    </button>
                                    {/* Floating hearts */}
                                    {hearts.map((h) => (
                                        <span
                                            key={h.id}
                                            className="absolute animate-heart-float text-accent pointer-events-none"
                                            style={{ left: h.x - 8, top: h.y - 8 }}
                                        >
                                            ♥
                                        </span>
                                    ))}
                                </div>
                                {/* Video indicator */}
                                {item.type === 'video' && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-14 h-14 rounded-full glass flex items-center justify-center">
                                            <Play size={24} className="text-foreground ml-1" />
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </ScrollReveal>
                    ))}
                </div>
            )}

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center"
                        onClick={closeModal}
                    >
                        {/* Backdrop */}
                        <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />

                        {/* Content */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: 'spring', damping: 25 }}
                            className="relative z-10 max-w-4xl max-h-[85vh] mx-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {media[selectedIndex].type === 'video' ? (
                                <video
                                    src={media[selectedIndex].url}
                                    controls
                                    autoPlay
                                    className="w-full max-h-[80vh] object-contain rounded-2xl"
                                />
                            ) : (
                                <img
                                    src={media[selectedIndex].url}
                                    alt={media[selectedIndex].caption || ''}
                                    className="w-full h-full object-contain rounded-2xl"
                                />
                            )}
                            {/* Caption */}
                            {media[selectedIndex].caption && (
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent rounded-b-2xl">
                                    <p className="text-white font-light text-center">{media[selectedIndex].caption}</p>
                                </div>
                            )}
                        </motion.div>

                        {/* Navigation */}
                        <button
                            onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full glass hover:bg-white/20 transition-colors"
                            disabled={selectedIndex === 0}
                        >
                            <ChevronLeft className="text-white" size={24} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); navigate(1); }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full glass hover:bg-white/20 transition-colors"
                            disabled={selectedIndex === media.length - 1}
                        >
                            <ChevronRight className="text-white" size={24} />
                        </button>
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 z-20 p-3 rounded-full glass hover:bg-white/20 transition-colors"
                        >
                            <X className="text-white" size={20} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
