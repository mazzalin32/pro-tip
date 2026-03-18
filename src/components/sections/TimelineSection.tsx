'use client';

import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';

const MILESTONES = [
    {
        year: '2008',
        emoji: '✨',
        title: 'Born Into the World',
        desc: 'March 6 — a Pisces queen arrived. Compassionate, dreamy, and full of magic from day one.',
    },
    {
        year: '2016',
        emoji: '📚',
        title: 'The Curious Years',
        desc: 'Big questions, bigger dreams, and an unstoppable love for learning.',
    },
    {
        year: '2022',
        emoji: '🦋',
        title: 'Finding Her Wings',
        desc: 'Stepping into the spotlight and learning what she was truly made of.',
    },
    {
        year: '2025',
        emoji: '🌸',
        title: 'In Full Bloom',
        desc: 'Bold, magnetic, and quietly unstoppable in every room she walks into.',
    },
    {
        year: '2026',
        emoji: '🎂',
        title: '18 & Radiant',
        desc: 'Officially grown. A new chapter — written entirely by her.',
    },
];

const ZODIAC = {
    sign: 'Pisces',
    symbol: '♓',
    dates: 'Feb 19 – Mar 20',
    traits: ['Empathetic', 'Creative', 'Intuitive', 'Gentle'],
};

export function TimelineSection() {
    return (
        <section className="py-16 px-6 max-w-3xl mx-auto">
            <ScrollReveal>
                <div className="text-center mb-10">
                    <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Her Journey</p>
                    <h2 className="text-3xl md:text-4xl font-serif text-gradient">The Story So Far</h2>
                </div>
            </ScrollReveal>

            {/* Zodiac card */}
            <ScrollReveal>
                <div className="glass rounded-2xl p-5 flex items-center gap-5 max-w-sm mx-auto mb-12">
                    <span className="text-4xl">{ZODIAC.symbol}</span>
                    <div>
                        <p className="font-serif text-lg text-foreground">{ZODIAC.sign}</p>
                        <p className="text-[10px] text-muted-foreground tracking-wider">{ZODIAC.dates}</p>
                        <div className="flex gap-1.5 mt-1.5 flex-wrap">
                            {ZODIAC.traits.map(t => (
                                <span key={t} className="text-[9px] px-2 py-0.5 rounded-full bg-primary/10 text-primary/80">{t}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </ScrollReveal>

            {/* Timeline */}
            <div className="relative">
                <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-foreground/12 to-transparent" />

                <div className="space-y-8">
                    {MILESTONES.map((m, i) => (
                        <ScrollReveal key={m.year} delay={i * 0.1} direction="right">
                            <motion.div
                                whileHover={{ x: 4 }}
                                transition={{ duration: 0.25 }}
                                className="flex gap-5 items-start group"
                            >
                                <motion.div
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 + 0.1, type: 'spring', stiffness: 200 }}
                                    className="w-12 h-12 shrink-0 rounded-full glass flex items-center justify-center text-lg z-10 group-hover:shadow-lg transition-shadow"
                                >
                                    {m.emoji}
                                </motion.div>

                                <div className="pt-2 pb-4 min-w-0">
                                    <p className="text-[9px] text-muted-foreground font-mono tracking-widest mb-0.5 uppercase">{m.year}</p>
                                    <h4 className="text-base font-serif text-foreground mb-1">{m.title}</h4>
                                    <p className="text-xs text-muted-foreground font-light leading-relaxed">{m.desc}</p>
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
