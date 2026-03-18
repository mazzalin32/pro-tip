'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Gift, Sparkles } from 'lucide-react';

const LETTER = `Dear Abuello, 🖋️✨

I wanted to take a second to write this down because sometimes saying it out loud doesn't do it justice. Happy Birthday! 🎂

Having you in my life is such a gift. You've been the person who stays through the chaos, the one who makes the good times even better, and the one who always knows exactly what I'm thinking without me saying a word. Thank you for being my constant. 🫂💫

I hope this year brings you as much happiness as you give to everyone around you. You deserve the world and then some. I'm so proud of the person you are and so lucky to be by your side through it all. 🌎❤️

To many more years of late-night talks, endless inside jokes, and making the best memories. Have the most amazing day, Abuello. You're truly one of a kind. 🥂✨

With all my love,`;

interface GiftBoxProps {
    giftMessage?: string;
}

export function GiftBoxSection({ giftMessage }: GiftBoxProps) {
    const [isOpening, setIsOpening] = useState(false);
    const [isRevealed, setIsRevealed] = useState(false);
    const [particles, setParticles] = useState<{ id: number; x: number; y: number; r: number; delay: number; color: string }[]>([]);

    useEffect(() => {
        const colors = ['#f9a8d4', '#fbbf24', '#a78bfa', '#34d399', '#f87171', '#60a5fa', '#fb923c'];
        setParticles(
            [...Array(40)].map((_, i) => ({
                id: i,
                x: Math.random() * 500 - 250,
                y: -(Math.random() * 400 + 60),
                r: Math.random() * 720 - 360,
                delay: Math.random() * 0.8,
                color: colors[i % colors.length],
            })),
        );
    }, []);

    const handleOpen = () => {
        if (isRevealed) return;
        setIsOpening(true);
        setTimeout(() => setIsRevealed(true), 3000);
    };

    const handleReset = () => {
        setIsOpening(false);
        setIsRevealed(false);
    };

    return (
        <section className="py-24 px-6 max-w-4xl mx-auto relative" id="gift">
            <ScrollReveal>
                <div className="text-center mb-16 relative">
                    <motion.div
                        animate={{ y: [0, -10, 0], rotate: [0, 8, -8, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                        className="text-5xl mb-4"
                    >
                        🎀
                    </motion.div>
                    <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Something Special</p>
                    <h2 className="text-4xl md:text-6xl font-serif text-gradient mb-4">My Birthday Gift</h2>
                    <p className="text-muted-foreground font-light max-w-md mx-auto">
                        A little surprise wrapped with love, just for me.
                    </p>
                    <div className="section-divider mt-8" />
                </div>
            </ScrollReveal>

            {/* Gift Box */}
            <div className="flex flex-col items-center justify-center min-h-[500px] relative">
                <AnimatePresence mode="wait">
                    {!isRevealed ? (
                        <motion.div
                            key="box"
                            className="relative cursor-pointer"
                            onClick={handleOpen}
                            whileHover={!isOpening ? { scale: 1.05, rotate: 2 } : {}}
                            whileTap={!isOpening ? { scale: 0.95 } : {}}
                        >
                            {/* Pulsing glow */}
                            <motion.div
                                className="absolute inset-0 -m-24 rounded-full"
                                style={{ background: 'radial-gradient(circle, var(--glow) 0%, transparent 70%)' }}
                                animate={isOpening ? {
                                    scale: [1, 2, 3.5],
                                    opacity: [0.6, 1, 0],
                                } : {
                                    scale: [1, 1.15, 1],
                                    opacity: [0.25, 0.55, 0.25],
                                }}
                                transition={isOpening ? { duration: 2.8 } : { duration: 2.5, repeat: Infinity }}
                            />

                            {/* Secondary glow ring */}
                            <motion.div
                                className="absolute inset-0 -m-32 rounded-full border border-primary/20"
                                animate={isOpening ? { scale: [1, 3], opacity: [0.3, 0] } : { scale: [1, 1.08, 1], opacity: [0.1, 0.25, 0.1] }}
                                transition={isOpening ? { duration: 2 } : { duration: 3, repeat: Infinity }}
                            />

                            {/* Box body */}
                            <motion.div
                                className="relative z-10 w-48 h-48 md:w-64 md:h-64"
                                animate={isOpening ? {
                                    rotateY: [0, 20, -20, 15, -15, 10, -10, 0],
                                    rotateX: [0, -8, 8, -5, 5, 0],
                                    scale: [1, 1.05, 0.97, 1.02, 1],
                                } : { y: [0, -6, 0] }}
                                transition={isOpening ? { duration: 2.2 } : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                {/* Box base */}
                                <div className="absolute bottom-0 left-0 right-0 h-[65%] rounded-2xl bg-gradient-to-br from-primary to-accent shadow-2xl">
                                    <div className="absolute inset-0 rounded-2xl border-2 border-primary-foreground/20" />
                                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 bg-primary-foreground/20 rounded" />
                                    <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-6 bg-primary-foreground/20 rounded" />
                                    {/* Shimmer sweep */}
                                    <motion.div
                                        className="absolute inset-0 rounded-2xl overflow-hidden"
                                        initial={false}
                                    >
                                        <motion.div
                                            className="absolute -inset-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                                            animate={{ x: ['0%', '200%'] }}
                                            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3 }}
                                        />
                                    </motion.div>
                                </div>

                                {/* Box lid */}
                                <motion.div
                                    className="absolute top-0 left-[-8px] right-[-8px] h-[40%] rounded-2xl bg-gradient-to-br from-primary via-accent to-primary shadow-xl origin-bottom"
                                    animate={isOpening ? {
                                        rotateX: [0, -10, -140],
                                        y: [0, -10, -60],
                                        opacity: [1, 1, 0],
                                    } : {
                                        y: [0, -5, 0],
                                    }}
                                    transition={isOpening ? { duration: 2.5, ease: [0.36, 0, 0.66, 1] } : { duration: 2.5, repeat: Infinity }}
                                    style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
                                >
                                    <div className="absolute inset-0 rounded-2xl border-2 border-primary-foreground/20" />
                                    <div className="absolute top-[-16px] left-1/2 -translate-x-1/2 flex items-center">
                                        <div className="w-8 h-8 rounded-full bg-primary-foreground/30 -mr-1 border border-primary-foreground/20" />
                                        <div className="w-4 h-4 rounded-full bg-accent" />
                                        <div className="w-8 h-8 rounded-full bg-primary-foreground/30 -ml-1 border border-primary-foreground/20" />
                                    </div>
                                </motion.div>

                                {/* Light burst */}
                                {isOpening && (
                                    <motion.div
                                        className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40"
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: [0, 1, 0.8, 0], scale: [0, 2, 4, 6] }}
                                        transition={{ duration: 2.8, delay: 0.8 }}
                                        style={{
                                            background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, var(--glow) 30%, transparent 70%)',
                                            borderRadius: '50%',
                                        }}
                                    />
                                )}
                            </motion.div>

                            {/* Confetti explosion */}
                            {isOpening && particles.map((p) => (
                                <motion.div
                                    key={p.id}
                                    className="absolute top-1/2 left-1/2 rounded-sm"
                                    style={{ width: 8, height: 8, backgroundColor: p.color }}
                                    initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
                                    animate={{
                                        x: p.x,
                                        y: p.y,
                                        opacity: [1, 1, 0],
                                        rotate: p.r,
                                        scale: [0, 1, 0.6],
                                    }}
                                    transition={{ duration: 2.2, delay: 1.2 + p.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
                                />
                            ))}

                            {/* Sparkle ring */}
                            {[...Array(12)].map((_, i) => (
                                <motion.div
                                    key={`sp-${i}`}
                                    className="absolute top-1/2 left-1/2 text-accent"
                                    animate={{
                                        opacity: [0, 0.7, 0],
                                        scale: [0.5, 1.2, 0.5],
                                    }}
                                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                                    style={{
                                        transform: `translate(-50%, -50%) rotate(${i * 30}deg) translateY(-${90 + Math.random() * 30}px)`,
                                    }}
                                >
                                    <Sparkles size={10} />
                                </motion.div>
                            ))}

                            {!isOpening && (
                                <motion.p
                                    className="text-center mt-10 text-muted-foreground text-sm uppercase tracking-widest"
                                    animate={{ opacity: [0.3, 1, 0.3] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    Tap to open ✨
                                </motion.p>
                            )}
                        </motion.div>
                    ) : (
                        /* ── Revealed: Realistic paper letter ── */
                        <motion.div
                            key="letter"
                            initial={{ opacity: 0, scale: 0.6, rotateX: 30, y: 60 }}
                            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full max-w-xl mx-auto perspective-[1200px]"
                        >
                            {/* Envelope flap opening (decorative) */}
                            <motion.div
                                className="h-6 mx-4 rounded-t-xl"
                                style={{ background: 'linear-gradient(135deg, #d4a574 0%, #c4956a 100%)' }}
                                initial={{ scaleY: 1 }}
                                animate={{ scaleY: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                            />

                            {/* The paper note */}
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 1, delay: 0.6 }}
                                className="relative rounded-2xl p-8 md:p-12 overflow-hidden"
                                style={{
                                    background: 'linear-gradient(145deg, #faf6f0 0%, #f5efe6 30%, #ede5d8 60%, #f8f3eb 100%)',
                                    boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 4px 12px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.5)',
                                }}
                            >
                                {/* Paper texture & grain */}
                                <div
                                    className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-multiply"
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                                        backgroundSize: '180px 180px',
                                    }}
                                />

                                {/* Faint ruled lines */}
                                <div className="absolute inset-x-8 top-16 bottom-8 pointer-events-none opacity-[0.06]"
                                    style={{
                                        backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #8b7355 27px, #8b7355 28px)',
                                    }}
                                />

                                {/* Red margin line */}
                                <div className="absolute left-16 top-8 bottom-8 w-px bg-red-400/15 pointer-events-none" />

                                {/* Coffee stain (decorative) */}
                                <div
                                    className="absolute top-6 right-8 w-14 h-14 rounded-full opacity-[0.035] pointer-events-none"
                                    style={{
                                        background: 'radial-gradient(circle, #6b4423 30%, transparent 65%)',
                                    }}
                                />

                                {/* Fold crease */}
                                <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-black/[0.04] to-transparent pointer-events-none" />

                                {/* Letter text — each paragraph fades in */}
                                <div className="relative z-10">
                                    {LETTER.split('\n\n').map((para, i) => (
                                        <motion.p
                                            key={i}
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.7, delay: 1 + i * 0.5 }}
                                            className="mb-4 text-sm md:text-base leading-relaxed whitespace-pre-line"
                                            style={{
                                                color: '#3c2f1f',
                                                fontFamily: "'Georgia', 'Palatino', 'Times New Roman', serif",
                                            }}
                                        >
                                            {para}
                                        </motion.p>
                                    ))}

                                    {/* Signature with flourish */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.8, delay: 4 }}
                                        className="mt-6 flex items-end gap-3"
                                    >
                                        <span
                                            className="text-xl md:text-2xl italic"
                                            style={{
                                                color: '#5c3d1e',
                                                fontFamily: "'Georgia', 'Palatino', serif",
                                            }}
                                        >
                                            Forever yours 💕
                                        </span>
                                    </motion.div>
                                </div>

                                {/* Curled corner effect (bottom-right) */}
                                <div
                                    className="absolute bottom-0 right-0 w-10 h-10 pointer-events-none"
                                    style={{
                                        background: 'linear-gradient(225deg, transparent 50%, rgba(0,0,0,0.03) 50%)',
                                        borderRadius: '0 0 16px 0',
                                    }}
                                />
                            </motion.div>

                            {/* Stamp / seal */}
                            <motion.div
                                initial={{ scale: 0, rotate: -30 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ delay: 4.5, type: 'spring', stiffness: 200 }}
                                className="mx-auto mt-4 w-16 h-16 rounded-full flex items-center justify-center"
                                style={{
                                    background: 'radial-gradient(circle, #c53030 0%, #9b2c2c 100%)',
                                    boxShadow: '0 4px 12px rgba(197,48,48,0.4)',
                                }}
                            >
                                <span className="text-white text-2xl">💌</span>
                            </motion.div>

                            {/* Re-open */}
                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 5 }}
                                onClick={handleReset}
                                className="mt-6 mx-auto block text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest"
                            >
                                Read Again
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
