'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CountdownTimerProps {
    targetDate: Date;
    onComplete?: () => void;
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export function CountdownTimer({ targetDate, onComplete }: CountdownTimerProps) {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const calculate = () => {
            const now = new Date().getTime();
            const target = targetDate.getTime();
            const diff = target - now;

            if (diff <= 0) {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                onComplete?.();
                return;
            }

            setTimeLeft({
                days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((diff % (1000 * 60)) / 1000),
            });
        };

        calculate();
        const interval = setInterval(calculate, 1000);
        return () => clearInterval(interval);
    }, [targetDate, onComplete]);

    if (!mounted) return null;

    const units: { label: string; value: number }[] = [
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Minutes', value: timeLeft.minutes },
        { label: 'Seconds', value: timeLeft.seconds },
    ];

    return (
        <div className="flex items-center justify-center gap-3 md:gap-6">
            {units.map((unit, i) => (
                <motion.div
                    key={unit.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 + 0.5, duration: 0.8, ease: 'easeOut' }}
                    className="flex flex-col items-center"
                >
                    <div className="glass rounded-2xl p-4 md:p-6 min-w-[70px] md:min-w-[100px] animate-glow">
                        <motion.span
                            key={unit.value}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="block text-3xl md:text-5xl font-serif font-bold text-gradient tabular-nums text-center"
                        >
                            {String(unit.value).padStart(2, '0')}
                        </motion.span>
                    </div>
                    <span className="mt-2 text-xs md:text-sm text-muted-foreground uppercase tracking-[0.2em] font-light">
                        {unit.label}
                    </span>
                    {i < units.length - 1 && (
                        <span className="hidden" />
                    )}
                </motion.div>
            ))}
        </div>
    );
}
