'use client';

import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { BookOpen, Music2, Star } from 'lucide-react';

const CURRENTLY = [
    {
        icon: <BookOpen size={18} />,
        label: 'Reading',
        value: 'The Kite Runner',
        sub: 'Khaled Hosseini',
        color: 'from-amber-400/20 to-orange-400/20',
    },
    {
        icon: <Music2 size={18} />,
        label: 'Listening',
        value: 'Perfect',
        sub: 'Ed Sheeran',
        color: 'from-rose-400/20 to-pink-400/20',
    },
    {
        icon: <Star size={18} />,
        label: 'Dreaming of',
        value: 'Rome at Sunset',
        sub: 'Next big adventure 🌅',
        color: 'from-violet-400/20 to-indigo-400/20',
    },
];

export function CurrentlySection() {
    return (
        <section className="py-16 px-6 max-w-3xl mx-auto">
            <ScrollReveal>
                <div className="text-center mb-10">
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-2">Right Now</p>
                    <h3 className="text-3xl md:text-4xl font-serif text-gradient">Currently Into</h3>
                </div>
            </ScrollReveal>

            <div className="space-y-4">
                {CURRENTLY.map((item, i) => (
                    <ScrollReveal key={item.label} delay={i * 0.15} direction="right">
                        <motion.div
                            whileHover={{ scale: 1.02, x: 4 }}
                            transition={{ duration: 0.3 }}
                            className="relative glass rounded-2xl p-5 overflow-hidden group cursor-default"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />
                            <div className="relative z-10 flex items-center gap-5">
                                <div className="glass rounded-xl p-3 text-primary shrink-0">{item.icon}</div>
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{item.label}</p>
                                    <p className="text-foreground font-medium mt-0.5">{item.value}</p>
                                    <p className="text-xs text-muted-foreground/70 mt-0.5">{item.sub}</p>
                                </div>
                            </div>
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    );
}
