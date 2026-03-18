'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Music, Film, Quote, Palette, Sparkles, Heart } from 'lucide-react';

interface FavoriteItem {
    id: string;
    category: string;
    title: string;
    description?: string;
    imageUrl?: string;
    link?: string;
}

interface CategoryData {
    id: string;
    label: string;
    icon: React.ReactNode;
    color: string;
    items: FavoriteItem[];
}

const categoryConfig: Record<string, { icon: React.ReactNode; color: string }> = {
    Songs: { icon: <Music size={18} />, color: 'from-pink-400/20 to-rose-400/20' },
    Movies: { icon: <Film size={18} />, color: 'from-purple-400/20 to-indigo-400/20' },
    Quotes: { icon: <Quote size={18} />, color: 'from-amber-400/20 to-orange-400/20' },
    Colors: { icon: <Palette size={18} />, color: 'from-teal-400/20 to-cyan-400/20' },
    Hobbies: { icon: <Sparkles size={18} />, color: 'from-emerald-400/20 to-green-400/20' },
};

function VinylDisc() {
    return (
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-foreground/90 to-foreground/60 flex items-center justify-center group-hover:animate-vinyl transition-all">
            <div className="w-3 h-3 rounded-full bg-background" />
            <div className="absolute w-8 h-8 rounded-full border border-foreground/20" />
        </div>
    );
}

function FavoriteCard({ item, category, index }: { item: FavoriteItem; category: CategoryData; index: number }) {
    const isSong = category.id === 'Songs';
    const isQuote = category.id === 'Quotes';

    return (
        <ScrollReveal delay={index * 0.1} direction={index % 2 === 0 ? 'up' : 'right'}>
            <motion.div
                className={`group relative glass rounded-2xl overflow-hidden p-5 cursor-pointer ${isQuote ? 'col-span-full md:col-span-1' : ''}`}
                whileHover={{
                    scale: 1.03,
                    rotateX: 2,
                    rotateY: -2,
                    transition: { duration: 0.3 },
                }}
                style={{ perspective: '1000px' }}
            >
                {/* Gradient glow behind */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

                <div className="relative z-10 flex items-center gap-4">
                    {/* Image or Vinyl */}
                    {item.imageUrl ? (
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                            {isSong && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <VinylDisc />
                                </div>
                            )}
                        </div>
                    ) : isSong ? (
                        <div className="relative shrink-0">
                            <VinylDisc />
                        </div>
                    ) : null}

                    {/* Text */}
                    <div className="min-w-0">
                        <h4 className={`font-medium text-foreground leading-snug ${isQuote ? 'font-serif italic text-lg' : 'text-sm'}`}>
                            {item.title}
                        </h4>
                        {item.description && (
                            <p className="text-xs text-muted-foreground mt-1 truncate">{item.description}</p>
                        )}
                    </div>
                </div>
            </motion.div>
        </ScrollReveal>
    );
}

export function FavoritesSection() {
    const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('');

    useEffect(() => {
        fetch('/api/favorites')
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
            .then(data => {
                if (Array.isArray(data)) {
                    setFavorites(data);
                    // Set first category as active
                    if (data.length > 0) {
                        const firstCategory = data[0].category;
                        setActiveTab(firstCategory);
                    }
                }
            })
            .catch(err => console.error('Failed to load favorites:', err))
            .finally(() => setIsLoading(false));
    }, []);

    // Group favorites by category
    const categories: CategoryData[] = Object.entries(
        favorites.reduce((acc, item) => {
            if (!acc[item.category]) acc[item.category] = [];
            acc[item.category].push(item);
            return acc;
        }, {} as Record<string, FavoriteItem[]>)
    ).map(([cat, items]) => ({
        id: cat,
        label: cat,
        icon: categoryConfig[cat]?.icon || <Sparkles size={18} />,
        color: categoryConfig[cat]?.color || 'from-gray-400/20 to-slate-400/20',
        items,
    }));

    const activeCategory = categories.find((c) => c.id === activeTab);

    return (
        <section className="py-24 px-6 max-w-6xl mx-auto" id="favorites">
            <ScrollReveal>
                <div className="text-center mb-16 relative">
                    <div className="absolute top-0 right-10 text-4xl opacity-20 animate-float">🦋</div>
                    <div className="absolute bottom-0 left-10 text-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}>🌸</div>

                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Things I Love</p>
                    <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-4">My Favorites</h2>
                    <p className="text-muted-foreground font-light max-w-md mx-auto">
                        A curated collection of everything that makes my heart flutter.
                    </p>
                    <div className="section-divider mt-8" />
                </div>
            </ScrollReveal>

            {/* Loading */}
            {isLoading && (
                <div className="flex justify-center gap-3 mb-12 animate-pulse">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-10 w-24 rounded-full bg-foreground/5" />
                    ))}
                </div>
            )}

            {/* Empty State */}
            {!isLoading && favorites.length === 0 && (
                <div className="text-center py-12">
                    <Heart size={40} className="mx-auto mb-3 text-muted-foreground/20" />
                    <p className="text-muted-foreground font-light">No favorites added yet. Add some from the admin panel!</p>
                </div>
            )}

            {/* Tab Switcher */}
            {!isLoading && categories.length > 0 && (
                <>
                    <ScrollReveal delay={0.2}>
                        <div className="flex flex-wrap justify-center gap-2 mb-12">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveTab(cat.id)}
                                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === cat.id
                                        ? 'bg-foreground text-background shadow-lg scale-105'
                                        : 'glass text-muted-foreground hover:text-foreground hover:scale-105'
                                        }`}
                                >
                                    {cat.icon}
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </ScrollReveal>

                    {/* Cards Grid */}
                    <AnimatePresence mode="wait">
                        {activeCategory && (
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                            >
                                {activeCategory.items.map((item, i) => (
                                    <FavoriteCard key={item.id} item={item} category={activeCategory} index={i} />
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </>
            )}
        </section>
    );
}
