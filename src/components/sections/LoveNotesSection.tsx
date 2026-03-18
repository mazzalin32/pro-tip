'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Send, Feather } from 'lucide-react';
import { useThemeStore } from '@/store/useThemeStore';

interface LoveNote {
    id: string;
    from: string;
    content: string;
    date: string;
}

// Demo data
const demoNotes: LoveNote[] = [
    {
        id: '1',
        from: 'With All My Love',
        content: 'From the first moment I saw your smile, I knew my world would never be the same. You paint every day with colors I never knew existed. Your laughter is the melody that makes my heart dance. Happy Birthday, my beautiful soul.',
        date: '2026-03-01',
    },
    {
        id: '2',
        from: 'A Secret Admirer',
        content: 'You are the kind of rare that the world searches for and never finds. But I found you. And every single day, I am grateful for the light you bring into this world. Never stop being the extraordinary person that you are.',
        date: '2026-02-28',
    },
    {
        id: '3',
        from: 'Your Forever Person',
        content: 'If I could give you one thing in life, it would be the ability to see yourself through my eyes. Only then would you realize how special, how beautiful, and how absolutely magical you are to me.',
        date: '2026-02-27',
    },
];

function TypewriterText({ text, speed = 40 }: { text: string; speed?: number }) {
    const [displayed, setDisplayed] = useState('');
    const [isComplete, setIsComplete] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        setDisplayed('');
        setIsComplete(false);
        let i = 0;
        const interval = setInterval(() => {
            if (i < text.length) {
                setDisplayed(text.slice(0, i + 1));
                i++;
            } else {
                setIsComplete(true);
                clearInterval(interval);
            }
        }, speed);
        return () => clearInterval(interval);
    }, [text, speed, isVisible]);

    return (
        <div ref={ref}>
            <p className="text-foreground/80 font-light leading-relaxed text-lg italic font-serif">
                &ldquo;{displayed}
                {!isComplete && <span className="inline-block w-[2px] h-5 bg-primary ml-1 align-middle" style={{ animation: 'typewriter-cursor 0.8s infinite' }} />}
                {isComplete && '&rdquo;'}
            </p>
        </div>
    );
}

function FloatingPetals() {
    const [petals, setPetals] = useState<{ id: number; left: string; delay: string; duration: string; size: number }[]>([]);

    useEffect(() => {
        const newPetals = [...Array(12)].map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 10}s`,
            duration: `${Math.random() * 8 + 8}s`,
            size: Math.random() * 14 + 8,
        }));
        setPetals(newPetals);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {petals.map((p) => (
                <span
                    key={p.id}
                    className="absolute animate-petal text-primary/40"
                    style={{
                        left: p.left,
                        animationDelay: p.delay,
                        animationDuration: p.duration,
                        fontSize: `${p.size}px`,
                    }}
                >
                    🌸
                </span>
            ))}
        </div>
    );
}

export function LoveNotesSection() {
    const theme = useThemeStore((s) => s.theme);
    const [notes, setNotes] = useState<LoveNote[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeNote, setActiveNote] = useState(0);

    useEffect(() => {
        fetch('/api/notes')
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
            .then(data => {
                if (Array.isArray(data) && data.length > 0) {
                    setNotes(data);
                } else {
                    // Fallback to demo notes if no notes in DB
                    setNotes(demoNotes);
                }
            })
            .catch(() => {
                setNotes(demoNotes);
            })
            .finally(() => setIsLoading(false));
    }, []);

    const displayNotes = notes.length > 0 ? notes : demoNotes;

    if (isLoading) {
        return (
            <section className="py-24 px-6 max-w-5xl mx-auto" id="notes">
                <div className="animate-pulse space-y-6">
                    <div className="h-8 w-48 bg-foreground/5 rounded-lg mx-auto" />
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-40 bg-foreground/5 rounded-3xl" />
                    ))}
                </div>
            </section>
        );
    }

    return (
        <section className="py-24 px-6 max-w-5xl mx-auto relative" id="notes">
            {/* Floating petals only on pink theme */}
            {theme === 'pink' && <FloatingPetals />}

            <ScrollReveal>
                <div className="text-center mb-16 relative z-10">
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">From The Heart</p>
                    <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-4">Notes For Me</h2>
                    <p className="text-muted-foreground font-light max-w-md mx-auto">
                        Sweet little words, from the people who love me most.
                    </p>
                    <div className="section-divider mt-8" />
                </div>
            </ScrollReveal>

            {/* Notes Display */}
            <div className="relative z-10 space-y-8">
                {displayNotes.map((note, i) => (
                    <ScrollReveal key={note.id} delay={i * 0.2}>
                        <motion.div
                            className={`glass rounded-3xl p-8 md:p-12 cursor-pointer transition-all duration-500 ${activeNote === i ? 'animate-glow' : ''}`}
                            onClick={() => setActiveNote(i)}
                            whileHover={{ scale: 1.01 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                                    <Feather size={16} className="text-primary-foreground" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-foreground font-medium">{note.from}</h4>
                                    <p className="text-xs text-muted-foreground">{new Date(note.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                                </div>
                            </div>
                            {activeNote === i ? (
                                <TypewriterText text={note.content} />
                            ) : (
                                <p className="text-foreground/60 font-light leading-relaxed line-clamp-2 italic font-serif text-lg">
                                    &ldquo;{note.content.slice(0, 80)}...&rdquo;
                                </p>
                            )}
                        </motion.div>
                    </ScrollReveal>
                ))}
            </div>

            {/* Add Note CTA */}
            <ScrollReveal delay={0.4}>
                <div className="mt-12 text-center relative z-10">
                    <button className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full text-foreground font-medium hover:scale-105 active:scale-95 transition-all animate-glow">
                        <Send size={16} />
                        Write Me a Note
                    </button>
                </div>
            </ScrollReveal>
        </section>
    );
}
