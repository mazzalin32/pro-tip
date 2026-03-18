'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { BookOpen, RefreshCw } from 'lucide-react';

interface BibleVerse {
    reference: string;
    text: string;
    date: string;
    translation: string;
}

export function BibleSection() {
    const [verse, setVerse] = useState<BibleVerse | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/api/bible')
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
            .then(data => setVerse(data))
            .catch(err => console.error('Failed to load verse:', err))
            .finally(() => setIsLoading(false));
    }, []);

    if (isLoading) {
        return (
            <section className="py-24 px-6 max-w-4xl mx-auto" id="bible">
                <div className="animate-pulse">
                    <div className="h-8 w-48 bg-foreground/5 rounded-lg mx-auto mb-8" />
                    <div className="h-40 bg-foreground/5 rounded-2xl" />
                </div>
            </section>
        );
    }

    if (!verse) return null;

    return (
        <section className="py-24 px-6 max-w-4xl mx-auto" id="bible">
            <ScrollReveal>
                <div className="text-center mb-12">
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Daily Inspiration</p>
                    <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-4">Today&apos;s Verse</h2>
                    <p className="text-muted-foreground font-light max-w-md mx-auto">
                        A new Bible verse every day to inspire and uplift your spirit.
                    </p>
                    <div className="section-divider mt-8" />
                </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
                <motion.div
                    className="relative glass rounded-3xl p-8 md:p-12 text-center overflow-hidden"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                >
                    {/* Decorative elements */}
                    <div className="absolute top-4 left-6 text-4xl opacity-10">📖</div>
                    <div className="absolute bottom-4 right-6 text-4xl opacity-10">✝️</div>
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                    <div className="relative z-10">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6">
                            <BookOpen size={24} className="text-primary" />
                        </div>

                        <blockquote className="text-lg md:text-2xl font-serif text-foreground leading-relaxed mb-6 italic">
                            &ldquo;{verse.text}&rdquo;
                        </blockquote>

                        <div className="flex items-center justify-center gap-3">
                            <div className="h-px w-12 bg-primary/30" />
                            <p className="text-primary font-medium text-sm tracking-wide">
                                {verse.reference}
                            </p>
                            <div className="h-px w-12 bg-primary/30" />
                        </div>

                        <p className="text-muted-foreground/60 text-xs mt-3 tracking-wider uppercase">
                            {verse.translation} • {verse.date}
                        </p>
                    </div>
                </motion.div>
            </ScrollReveal>
        </section>
    );
}
