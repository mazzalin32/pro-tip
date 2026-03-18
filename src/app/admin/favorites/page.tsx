'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit3, X, Music, Film, Quote, Palette, Sparkles } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
    Songs: <Music size={16} />,
    Movies: <Film size={16} />,
    Quotes: <Quote size={16} />,
    Colors: <Palette size={16} />,
    Hobbies: <Sparkles size={16} />,
};

interface FavItem {
    id: string;
    category: string;
    title: string;
    description: string;
}

const initialFavorites: FavItem[] = [
    { id: '1', category: 'Songs', title: 'Perfect', description: 'Ed Sheeran' },
    { id: '2', category: 'Songs', title: 'All of Me', description: 'John Legend' },
    { id: '3', category: 'Movies', title: 'The Notebook', description: 'A love story' },
    { id: '4', category: 'Quotes', title: '"You are my today and all of my tomorrows."', description: 'Leo Christopher' },
    { id: '5', category: 'Colors', title: 'Rose Pink', description: 'Soft and romantic' },
    { id: '6', category: 'Hobbies', title: 'Photography', description: 'Capturing moments' },
];

const categories = ['All', 'Songs', 'Movies', 'Quotes', 'Colors', 'Hobbies'];

export default function FavoritesManager() {
    const [favorites, setFavorites] = useState<FavItem[]>([]);
    const [filter, setFilter] = useState('All');
    const [showAdd, setShowAdd] = useState(false);
    const [editItem, setEditItem] = useState<FavItem | null>(null);
    const [form, setForm] = useState({ category: 'Songs', title: '', description: '', imageUrl: '', link: '' });
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [addError, setAddError] = useState<string | null>(null);

    useEffect(() => {
        fetch('/api/favorites')
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
            .then(data => {
                if (Array.isArray(data)) {
                    setFavorites(data);
                } else {
                    setLoadError('Failed to load favorites: Invalid data');
                }
            })
            .catch(err => {
                console.error('Failed to load favorites:', err);
                setLoadError('Failed to load favorites. Check your database connection.');
            })
            .finally(() => setIsLoading(false));
    }, []);

    const filtered = filter === 'All' ? favorites : favorites.filter((f) => f.category === filter);

    const handleAdd = async () => {
        if (!form.title.trim()) return;
        setAddError(null);
        try {
            const res = await fetch('/api/favorites', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error('Failed to add favorite');
            const newItem = await res.json();
            setFavorites((prev) => [...prev, newItem]);
            setForm({ category: 'Songs', title: '', description: '', imageUrl: '', link: '' });
            setShowAdd(false);
        } catch (err) {
            console.error('Failed to add favorite:', err);
            setAddError('Failed to save. Please try again.');
        }
    };

    const handleEdit = async () => {
        if (!editItem) return;
        try {
            const res = await fetch(`/api/favorites/${editItem.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: editItem.title,
                    description: editItem.description,
                    category: editItem.category,
                }),
            });
            if (!res.ok) throw new Error('Failed to update');
            const updatedItem = await res.json();
            setFavorites((prev) => prev.map((f) => f.id === editItem.id ? updatedItem : f));
            setEditItem(null);
        } catch (err) {
            console.error('Failed to update favorite:', err);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Remove this favorite?')) {
            try {
                const res = await fetch(`/api/favorites/${id}`, { method: 'DELETE' });
                if (!res.ok) throw new Error('Failed to delete');
                setFavorites((prev) => prev.filter((f) => f.id !== id));
            } catch (err) {
                console.error('Failed to delete favorite:', err);
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Her Favorites</h1>
                    <p className="text-sm text-gray-400 mt-1">Add songs, movies, quotes, and things she loves</p>
                </div>
                <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">
                    <Plus size={16} /> Add Favorite
                </button>
            </div>

            {/* Load error */}
            {loadError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{loadError}</div>
            )}

            {/* Loading skeleton */}
            {isLoading && (
                <div className="space-y-2 animate-pulse">
                    {[1,2,3].map(i => <div key={i} className="h-16 bg-gray-100 rounded-xl" />)}
                </div>
            )}

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === cat ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* List */}
            <div className="space-y-2">
                <AnimatePresence>
                    {filtered.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="flex items-center gap-4 bg-white rounded-xl p-4 border border-gray-100 hover:border-gray-200 transition-colors"
                        >
                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                                {categoryIcons[item.category] || <Sparkles size={16} />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-gray-900 text-sm truncate">{item.title}</h4>
                                <p className="text-xs text-gray-400">{item.category} • {item.description}</p>
                            </div>
                            <div className="flex gap-1">
                                <button onClick={() => setEditItem(item)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                    <Edit3 size={14} className="text-gray-400" />
                                </button>
                                <button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                    <Trash2 size={14} className="text-red-400" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Add Modal */}
            <AnimatePresence>
                {showAdd && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setShowAdd(false)}
                    >
                        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl" onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900">Add a Favorite</h3>
                                <button onClick={() => setShowAdd(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-400" /></button>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">Category</label>
                                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm bg-white"
                                    >
                                        {categories.filter((c) => c !== 'All').map((c) => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">Title</label>
                                    <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                                        placeholder="e.g., Perfect by Ed Sheeran" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm" />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">Description</label>
                                    <input type="text" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                                        placeholder="A little note about it..." className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm" />
                                </div>
                                {addError && (
                                    <p className="text-red-500 text-sm">{addError}</p>
                                )}
                                <button onClick={handleAdd} className="w-full py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">
                                    Add Favorite
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Edit Modal */}
            <AnimatePresence>
                {editItem && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setEditItem(null)}
                    >
                        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl" onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900">Edit Favorite</h3>
                                <button onClick={() => setEditItem(null)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-400" /></button>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">Title</label>
                                    <input type="text" value={editItem.title} onChange={(e) => setEditItem({ ...editItem, title: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm" />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">Description</label>
                                    <input type="text" value={editItem.description} onChange={(e) => setEditItem({ ...editItem, description: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm" />
                                </div>
                                <button onClick={handleEdit} className="w-full py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">
                                    Save Changes
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
