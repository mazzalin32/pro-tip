'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Music, Film, Image as ImageIcon, Sparkles } from 'lucide-react';

interface FavoriteItem {
    id: string;
    category: string;
    title: string;
    description?: string;
    imageUrl?: string;
}

function catIcon(cat: string) {
    if (cat === 'Songs') return <Music size={12} />;
    if (cat === 'Movies' || cat === 'TV Shows' || cat === 'Trending') return <Film size={12} />;
    if (cat === 'Memories') return <ImageIcon size={12} />;
    return <Sparkles size={12} />;
}

export function FavoritesDrawer() {
    const [isOpen, setIsOpen] = useState(false);
    const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
    const [count, setCount] = useState(0);

    const load = () => {
        fetch('/api/favorites')
            .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
            .then(d => {
                if (Array.isArray(d)) { setFavorites(d); setCount(d.length); }
            })
            .catch(() => {});
    };

    useEffect(() => {
        load();
        window.addEventListener('favorites-updated', load);
        return () => window.removeEventListener('favorites-updated', load);
    }, []);

    const open = () => { setIsOpen(true); load(); };

    return (
        <>
            {/* Floating trigger */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={open}
                className="fixed bottom-6 left-6 z-40 flex items-center gap-2 px-4 py-3 glass-strong rounded-full shadow-lg"
                aria-label="Open favorites"
            >
                <Heart
                    size={18}
                    className={count > 0 ? 'text-rose-400 fill-rose-400' : 'text-muted-foreground'}
                />
                {count > 0 && (
                    <motion.span
                        key={count}
                        initial={{ scale: 1.4 }}
                        animate={{ scale: 1 }}
                        className="text-xs font-medium text-foreground"
                    >
                        {count}
                    </motion.span>
                )}
            </motion.button>

            {/* Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                        />
                        <motion.aside
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 240 }}
                            className="fixed right-0 top-0 h-full w-[88vw] max-w-xs z-50 overflow-y-auto"
                            style={{
                                background: 'var(--glass-bg, rgba(255,255,255,0.07))',
                                backdropFilter: 'blur(36px)',
                                WebkitBackdropFilter: 'blur(36px)',
                                borderLeft: '1px solid rgba(255,255,255,0.12)',
                            }}
                        >
                            <div className="p-6 space-y-4">
                                {/* Header */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Heart size={18} className="text-rose-400 fill-rose-400" />
                                        <span className="font-serif text-foreground text-lg">Starred</span>
                                        {count > 0 && (
                                            <span className="text-xs text-muted-foreground">({count})</span>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-1.5 rounded-lg hover:bg-foreground/5 transition-colors"
                                    >
                                        <X size={16} className="text-muted-foreground" />
                                    </button>
                                </div>

                                <p className="text-xs text-muted-foreground/70 font-light">
                                    Tap ♡ on any memory or discover card to save it here.
                                </p>

                                {/* Items */}
                                {favorites.length === 0 ? (
                                    <div className="text-center py-16">
                                        <Heart size={36} className="mx-auto mb-3 text-muted-foreground/20" />
                                        <p className="text-sm text-muted-foreground font-light">Nothing starred yet</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2 pt-2">
                                        {favorites.map(item => (
                                            <motion.div
                                                key={item.id}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="flex items-center gap-3 p-3 rounded-xl bg-foreground/5 hover:bg-foreground/10 transition-colors"
                                            >
                                                {item.imageUrl ? (
                                                    <img
                                                        src={item.imageUrl}
                                                        alt={item.title}
                                                        className="w-11 h-11 rounded-lg object-cover shrink-0"
                                                    />
                                                ) : (
                                                    <div className="w-11 h-11 rounded-lg bg-foreground/10 flex items-center justify-center shrink-0 text-muted-foreground">
                                                        {catIcon(item.category)}
                                                    </div>
                                                )}
                                                <div className="min-w-0">
                                                    <p className="text-sm font-medium text-foreground truncate">{item.title}</p>
                                                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                                                        {catIcon(item.category)}
                                                        <span>{item.category}</span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
