'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Palette, Type, Gift, Eye, EyeOff, Sparkles } from 'lucide-react';

const themes = [
    { id: 'beige', label: 'Beige Luxury', color: '#C8A97E', bg: '#F5EFE6' },
    { id: 'blue', label: 'Blue Dream', color: '#89CFF0', bg: '#EAF6FF' },
    { id: 'pink', label: 'Pink Romance', color: '#FF9EB5', bg: '#FFE4EC' },
    { id: 'lavender', label: 'Lavender Royal', color: '#C084FC', bg: '#F3E8FF' },
    { id: 'white', label: 'Pure White', color: '#CCCCCC', bg: '#FFFFFF' },
];

const sections = [
    { id: 'memories', label: 'Memories Gallery', description: 'The photo & video gallery section' },
    { id: 'favorites', label: 'Her Favorites', description: 'Songs, movies, quotes she loves' },
    { id: 'notes', label: 'Love Notes', description: 'Heartfelt messages and letters' },
    { id: 'gift', label: 'Gift Box', description: 'The interactive surprise gift' },
];

export default function SiteSettings() {
    const [activeTheme, setActiveTheme] = useState('beige');
    const [herName, setHerName] = useState('Agasaro');
    const [siteTitle, setSiteTitle] = useState('A Birthday Masterpiece');
    const [heroSubtext, setHeroSubtext] = useState('This little universe was built just for you.');
    const [giftMessage, setGiftMessage] = useState('You are the most beautiful chapter in a story I never want to end.');
    const [isBirthdayMode, setIsBirthdayMode] = useState(true);
    const [sectionVisibility, setSectionVisibility] = useState<Record<string, boolean>>({
        memories: true, favorites: true, notes: true, gift: true,
    });
    const [saved, setSaved] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/api/settings')
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
            .then(data => {
                if (data.activeTheme) setActiveTheme(data.activeTheme);
                if (data.herName) setHerName(data.herName);
                if (data.siteTitle) setSiteTitle(data.siteTitle);
                if (data.heroSubtext) setHeroSubtext(data.heroSubtext);
                if (data.giftMessage) setGiftMessage(data.giftMessage);
                if (data.isBirthdayMode !== undefined) setIsBirthdayMode(data.isBirthdayMode);
                if (data.showMemories !== undefined) {
                    setSectionVisibility({
                        memories: data.showMemories,
                        favorites: data.showFavorites,
                        notes: data.showNotes,
                        gift: data.showGift,
                    });
                }
            })
            .catch(err => console.error('Failed to load settings:', err))
            .finally(() => setIsLoading(false));
    }, []);

    const toggleSection = (id: string) => {
        setSectionVisibility((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const handleSave = async () => {
        setSaveError(null);
        try {
            const res = await fetch('/api/settings', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    activeTheme,
                    herName,
                    siteTitle,
                    heroSubtext,
                    giftMessage,
                    isBirthdayMode,
                    showMemories: sectionVisibility.memories,
                    showFavorites: sectionVisibility.favorites,
                    showNotes: sectionVisibility.notes,
                    showGift: sectionVisibility.gift,
                }),
            });
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed to save');
            }
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        } catch (err) {
            console.error('Failed to save settings:', err);
            setSaveError(err instanceof Error ? err.message : 'Failed to save settings. Please try again.');
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-4 max-w-3xl animate-pulse">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-32 bg-gray-100 rounded-2xl" />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-8 max-w-3xl">
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">Site Settings</h1>
                <p className="text-sm text-gray-400 mt-1">Change how the site looks and feels</p>
            </div>

            {/* ━━━ Theme ━━━ */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <Palette size={18} className="text-gray-500" />
                    <h3 className="font-semibold text-gray-900">Theme</h3>
                </div>
                <p className="text-sm text-gray-400 mb-4">Pick the color theme for the whole site</p>
                <div className="flex flex-wrap gap-3">
                    {themes.map((theme) => (
                        <button
                            key={theme.id}
                            onClick={() => setActiveTheme(theme.id)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all ${activeTheme === theme.id
                                ? 'border-gray-900 shadow-md scale-105'
                                : 'border-gray-100 hover:border-gray-200'
                                }`}
                        >
                            <div className="w-8 h-8 rounded-full border-2 border-white shadow-sm" style={{ background: theme.color }} />
                            <span className="text-sm font-medium text-gray-700">{theme.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* ━━━ Texts ━━━ */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
                <div className="flex items-center gap-2 mb-2">
                    <Type size={18} className="text-gray-500" />
                    <h3 className="font-semibold text-gray-900">Texts & Messages</h3>
                </div>
                <p className="text-sm text-gray-400">Change the words that appear on the site</p>

                <div>
                    <label className="text-sm text-gray-500 mb-1 block">Her Name (shows on homepage)</label>
                    <input type="text" value={herName} onChange={(e) => setHerName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm" />
                </div>

                <div>
                    <label className="text-sm text-gray-500 mb-1 block">Site Title (browser tab)</label>
                    <input type="text" value={siteTitle} onChange={(e) => setSiteTitle(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm" />
                </div>

                <div>
                    <label className="text-sm text-gray-500 mb-1 block">Homepage message (under her name)</label>
                    <textarea value={heroSubtext} onChange={(e) => setHeroSubtext(e.target.value)} rows={2}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm resize-none" />
                </div>

                <div>
                    <label className="text-sm text-gray-500 mb-1 block">Gift box surprise message</label>
                    <textarea value={giftMessage} onChange={(e) => setGiftMessage(e.target.value)} rows={3}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm resize-none" />
                </div>
            </div>

            {/* ━━━ Birthday Mode ━━━ */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={18} className="text-gray-500" />
                    <h3 className="font-semibold text-gray-900">Birthday Celebration Mode</h3>
                </div>
                <p className="text-sm text-gray-400 mb-4">
                    Turn this ON for birthday celebration with confetti and special styling.
                    Turn it OFF to keep the site as a beautiful personal homepage.
                </p>
                <button
                    onClick={() => setIsBirthdayMode(!isBirthdayMode)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${isBirthdayMode
                        ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                >
                    {isBirthdayMode ? '🎉 Birthday Mode ON' : 'Birthday Mode OFF'}
                </button>
            </div>

            {/* ━━━ Sections ━━━ */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <Gift size={18} className="text-gray-500" />
                    <h3 className="font-semibold text-gray-900">Show / Hide Sections</h3>
                </div>
                <p className="text-sm text-gray-400 mb-4">Turn sections on or off on the site</p>
                <div className="space-y-3">
                    {sections.map((section) => (
                        <div key={section.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                            <div>
                                <h4 className="text-sm font-medium text-gray-900">{section.label}</h4>
                                <p className="text-xs text-gray-400">{section.description}</p>
                            </div>
                            <button
                                onClick={() => toggleSection(section.id)}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${sectionVisibility[section.id]
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-gray-100 text-gray-400'
                                    }`}
                            >
                                {sectionVisibility[section.id] ? <Eye size={12} /> : <EyeOff size={12} />}
                                {sectionVisibility[section.id] ? 'Visible' : 'Hidden'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Save */}
            {saveError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                    {saveError}
                </div>
            )}
            <motion.button
                onClick={handleSave}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-medium transition-all ${saved
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
            >
                <Save size={16} />
                {saved ? 'Saved! ✓' : 'Save All Changes'}
            </motion.button>
        </div>
    );
}
