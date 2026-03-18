'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
    Film, Music, Star, Tv, BookOpen, Gamepad2, Headphones, ChevronLeft, ChevronRight, Heart,
} from 'lucide-react';

// ─── Types ──────────────────────────────────────────────
interface PosterItem { id: number | string; title: string; overview?: string; posterUrl: string | null; rating?: number; year?: string; genre?: string; mediaType?: string }
interface Song { id: string; title: string; artist: string; genre: string; year: string }
interface Book { id: string; title: string; author: string; coverUrl: string | null; year?: string; summary?: string }
interface Game { id: string; title: string; genre: string; platform: string; thumbnailUrl: string | null; description?: string }
interface Podcast { id: string; title: string; artist: string; genre: string; imageUrl: string | null }

type TabKey = 'movies' | 'tvShows' | 'songs' | 'books' | 'games' | 'podcasts';
const TABS: { key: TabKey; label: string; icon: typeof Film }[] = [
    { key: 'movies', label: 'Movies', icon: Film },
    { key: 'tvShows', label: 'TV Shows', icon: Tv },
    { key: 'songs', label: 'Songs', icon: Music },
    { key: 'books', label: 'Books', icon: BookOpen },
    { key: 'games', label: 'Games', icon: Gamepad2 },
    { key: 'podcasts', label: 'Podcasts', icon: Headphones },
];

interface DiscoverData {
    movies: PosterItem[]; tvShows: PosterItem[]; songs: Song[]; books: Book[];
    games: Game[]; podcasts: Podcast[];
}

// ─── Sub-components ─────────────────────────────────────
function PosterGrid({ items, emptyIcon: Icon, category, onStar, starred }: {
    items: PosterItem[];
    emptyIcon: typeof Film;
    category: string;
    onStar: (e: React.MouseEvent, category: string, item: PosterItem) => void;
    starred: Set<string | number>;
}) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {items.map((item, i) => (
                <ScrollReveal key={item.id} delay={i * 0.06}>
                    <motion.div className="group relative glass rounded-2xl overflow-hidden cursor-pointer" whileHover={{ scale: 1.03, y: -4 }} transition={{ duration: 0.3 }}>
                        <div className="aspect-[2/3] relative bg-foreground/5">
                            {item.posterUrl ? (
                                <img src={item.posterUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                                    <Icon size={40} className="text-muted-foreground/30" />
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            {item.overview && (
                                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                    <p className="text-white/80 text-xs leading-relaxed line-clamp-3">{item.overview}</p>
                                </div>
                            )}
                            {/* Heart button */}
                            <button
                                onClick={(e) => onStar(e, category, item)}
                                className="absolute top-2 left-2 p-1.5 rounded-full bg-black/50 backdrop-blur-sm transition-transform hover:scale-110"
                                aria-label="Save to favorites"
                            >
                                <Heart size={11} className={starred.has(item.id) ? 'fill-rose-400 text-rose-400' : 'text-white/70'} />
                            </button>
                            {item.rating != null && item.rating > 0 && (
                                <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm">
                                    <Star size={10} className="text-yellow-400 fill-yellow-400" />
                                    <span className="text-white text-xs font-medium">{item.rating}</span>
                                </div>
                            )}
                        </div>
                        <div className="p-3">
                            <h4 className="font-medium text-foreground text-sm truncate">{item.title}</h4>
                            <p className="text-xs text-muted-foreground mt-0.5">{[item.year, item.genre || item.mediaType].filter(Boolean).join(' • ')}</p>
                        </div>
                    </motion.div>
                </ScrollReveal>
            ))}
        </div>
    );
}

function SongGrid({ songs }: { songs: Song[] }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {songs.map((song, i) => (
                <ScrollReveal key={song.id} delay={i * 0.06}>
                    <motion.div className="group relative glass rounded-2xl p-5 cursor-pointer overflow-hidden" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-400/10 to-rose-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                        <div className="relative z-10 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-foreground/90 to-foreground/60 flex items-center justify-center shrink-0 group-hover:animate-vinyl relative">
                                <div className="w-3 h-3 rounded-full bg-background" />
                                <div className="absolute w-8 h-8 rounded-full border border-foreground/20" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <h4 className="font-medium text-foreground text-sm truncate">{song.title}</h4>
                                <p className="text-xs text-muted-foreground mt-0.5 truncate">{song.artist}</p>
                            </div>
                            <div className="shrink-0 text-right">
                                <span className="text-xs text-muted-foreground/60">{song.year}</span>
                                <p className="text-xs text-primary/60 mt-0.5">{song.genre}</p>
                            </div>
                        </div>
                    </motion.div>
                </ScrollReveal>
            ))}
        </div>
    );
}

function BookGrid({ books }: { books: Book[] }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {books.map((book, i) => (
                <ScrollReveal key={book.id} delay={i * 0.06}>
                    <motion.div className="group glass rounded-2xl overflow-hidden cursor-pointer" whileHover={{ scale: 1.03, y: -4 }} transition={{ duration: 0.3 }}>
                        <div className="aspect-[2/3] relative bg-foreground/5">
                            {book.coverUrl ? (
                                <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" loading="lazy" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-500/10 to-orange-500/10">
                                    <BookOpen size={40} className="text-muted-foreground/30" />
                                </div>
                            )}
                            {book.summary && (
                                <>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                        <p className="text-white/80 text-xs leading-relaxed line-clamp-3">{book.summary}</p>
                                    </div>
                                </>
                            )}
                        </div>
                        <div className="p-3">
                            <h4 className="font-medium text-foreground text-sm truncate">{book.title}</h4>
                            <p className="text-xs text-muted-foreground mt-0.5">{book.author}{book.year ? ` • ${book.year}` : ''}</p>
                        </div>
                    </motion.div>
                </ScrollReveal>
            ))}
        </div>
    );
}

function GameGrid({ games }: { games: Game[] }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {games.map((game, i) => (
                <ScrollReveal key={game.id} delay={i * 0.06}>
                    <motion.div className="group glass rounded-2xl overflow-hidden cursor-pointer" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                        {game.thumbnailUrl && (
                            <div className="aspect-video relative bg-foreground/5">
                                <img src={game.thumbnailUrl} alt={game.title} className="w-full h-full object-cover" loading="lazy" />
                            </div>
                        )}
                        <div className="p-4">
                            <div className="flex items-center gap-2 mb-1">
                                <Gamepad2 size={14} className="text-green-400" />
                                <h4 className="font-medium text-foreground text-sm truncate">{game.title}</h4>
                            </div>
                            <p className="text-xs text-muted-foreground">{game.genre} • {game.platform}</p>
                            {game.description && <p className="text-xs text-muted-foreground/70 mt-2 line-clamp-2">{game.description}</p>}
                        </div>
                    </motion.div>
                </ScrollReveal>
            ))}
        </div>
    );
}

function PodcastGrid({ podcasts }: { podcasts: Podcast[] }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {podcasts.map((pod, i) => (
                <ScrollReveal key={pod.id} delay={i * 0.06}>
                    <motion.div className="group glass rounded-2xl p-4 cursor-pointer overflow-hidden flex items-center gap-4" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-foreground/5 shrink-0">
                            {pod.imageUrl ? (
                                <img src={pod.imageUrl} alt={pod.title} className="w-full h-full object-cover" loading="lazy" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500/10 to-cyan-500/10">
                                    <Headphones size={20} className="text-muted-foreground/30" />
                                </div>
                            )}
                        </div>
                        <div className="min-w-0">
                            <h4 className="font-medium text-foreground text-sm truncate">{pod.title}</h4>
                            <p className="text-xs text-muted-foreground mt-0.5 truncate">{pod.artist}</p>
                            <span className="text-xs text-primary/60">{pod.genre}</span>
                        </div>
                    </motion.div>
                </ScrollReveal>
            ))}
        </div>
    );
}

// ─── Main Component ─────────────────────────────────────
export function RecommendationsSection() {
    const [data, setData] = useState<DiscoverData | null>(null);
    const [activeTab, setActiveTab] = useState<TabKey>('movies');
    const [isLoading, setIsLoading] = useState(true);
    const [starred, setStarred] = useState<Set<string | number>>(new Set());

    const handleStar = async (e: React.MouseEvent, category: string, item: PosterItem) => {
        e.stopPropagation();
        if (starred.has(item.id)) return;
        setStarred(prev => new Set([...prev, item.id]));
        try {
            await fetch('/api/favorites', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ category, title: item.title, imageUrl: item.posterUrl, description: item.overview }),
            });
            window.dispatchEvent(new Event('favorites-updated'));
        } catch { /* silent */ }
    };

    const tabsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetch('/api/recommendations')
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
            .then(d => setData(d))
            .catch(err => console.error('Failed to load recommendations:', err))
            .finally(() => setIsLoading(false));
    }, []);

    const scrollTabs = (dir: 'left' | 'right') => {
        tabsRef.current?.scrollBy({ left: dir === 'left' ? -200 : 200, behavior: 'smooth' });
    };

    if (isLoading) {
        return (
            <section className="py-24 px-6 max-w-7xl mx-auto" id="recommendations">
                <div className="animate-pulse">
                    <div className="h-8 w-64 bg-foreground/5 rounded-lg mx-auto mb-12" />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="aspect-[2/3] bg-foreground/5 rounded-2xl" />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    const renderContent = () => {
        if (!data) return null;
        switch (activeTab) {
            case 'movies': return <PosterGrid items={data.movies} emptyIcon={Film} category="Movies" onStar={handleStar} starred={starred} />;
            case 'tvShows': return <PosterGrid items={data.tvShows} emptyIcon={Tv} category="TV Shows" onStar={handleStar} starred={starred} />;
            case 'songs': return <SongGrid songs={data.songs} />;
            case 'books': return <BookGrid books={data.books} />;
            case 'games': return <GameGrid games={data.games} />;
            case 'podcasts': return <PodcastGrid podcasts={data.podcasts} />;
            default: return null;
        }
    };

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto" id="recommendations">
            <ScrollReveal>
                <div className="text-center mb-12">
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Discover</p>
                    <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-4">Explore & Enjoy</h2>
                    <p className="text-muted-foreground font-light max-w-md mx-auto">
                        Movies, shows, books, games, and more — curated just for you.
                    </p>
                    <div className="section-divider mt-8" />
                </div>
            </ScrollReveal>

            {/* Tab Switcher */}
            <ScrollReveal delay={0.2}>
                <div className="relative mb-12">
                    <button onClick={() => scrollTabs('left')} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 glass rounded-full p-1.5 text-muted-foreground hover:text-foreground md:hidden" aria-label="Scroll tabs left">
                        <ChevronLeft size={16} />
                    </button>
                    <div ref={tabsRef} className="flex gap-2 overflow-x-auto scrollbar-hide px-8 md:px-0 md:flex-wrap md:justify-center">
                        {TABS.map(tab => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap shrink-0 ${
                                        activeTab === tab.key
                                            ? 'bg-foreground text-background shadow-lg scale-105'
                                            : 'glass text-muted-foreground hover:text-foreground hover:scale-105'
                                    }`}
                                >
                                    <Icon size={14} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                    <button onClick={() => scrollTabs('right')} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 glass rounded-full p-1.5 text-muted-foreground hover:text-foreground md:hidden" aria-label="Scroll tabs right">
                        <ChevronRight size={16} />
                    </button>
                </div>
            </ScrollReveal>

            {/* Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                >
                    {renderContent()}
                </motion.div>
            </AnimatePresence>
        </section>
    );
}
