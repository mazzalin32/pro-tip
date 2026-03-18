'use client';

import React from 'react';
import { useThemeStore, LuxuryTheme } from '@/store/useThemeStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const themes: { name: LuxuryTheme; color: string; label: string }[] = [
    { name: 'beige', color: 'bg-[#fdfbf7]', label: 'Beige Luxury' },
    { name: 'blue', color: 'bg-[#f0f7ff]', label: 'Blue Dream' },
    { name: 'pink', color: 'bg-[#fff5f7]', label: 'Pink Romance' },
    { name: 'lavender', color: 'bg-[#fbf7ff]', label: 'Lavender Royal' },
    { name: 'white', color: 'bg-white', label: 'Pure White' },
];

export const ThemeSwitcher = () => {
    const { theme, setTheme } = useThemeStore();

    return (
        <div className="fixed bottom-8 right-8 z-50 flex gap-3 p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-2xl transition-all hover:scale-105">
            {themes.map((t) => (
                <button
                    key={t.name}
                    onClick={() => setTheme(t.name)}
                    className={cn(
                        "w-8 h-8 rounded-full border-2 transition-all duration-500 hover:rotate-12",
                        t.color,
                        theme === t.name ? "border-primary scale-125 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
                    )}
                    title={t.label}
                />
            ))}
        </div>
    );
};
