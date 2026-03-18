'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit3, X, Feather } from 'lucide-react';

interface NoteItem {
    id: string;
    from: string;
    content: string;
    date: string;
}

const initialNotes: NoteItem[] = [
    { id: '1', from: 'With All My Love', content: 'From the first moment I saw your smile, I knew my world would never be the same. You paint every day with colors I never knew existed.', date: '2026-03-01' },
    { id: '2', from: 'A Secret Admirer', content: 'You are the kind of rare that the world searches for and never finds. But I found you. And every day, I am grateful.', date: '2026-02-28' },
    { id: '3', from: 'Your Forever Person', content: 'If I could give you one thing in life, it would be the ability to see yourself through my eyes.', date: '2026-02-27' },
];

export default function NotesManager() {
    const [notes, setNotes] = useState<NoteItem[]>([]);
    const [showAdd, setShowAdd] = useState(false);
    const [editNote, setEditNote] = useState<NoteItem | null>(null);
    const [form, setForm] = useState({ from: '', content: '' });
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [addError, setAddError] = useState<string | null>(null);

    useEffect(() => {
        fetch('/api/notes')
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
            .then(data => {
                if (Array.isArray(data)) {
                    setNotes(data);
                } else {
                    setLoadError('Failed to load notes: Invalid data');
                }
            })
            .catch(err => {
                console.error('Failed to load notes:', err);
                setLoadError('Failed to load notes. Check your database connection.');
            })
            .finally(() => setIsLoading(false));
    }, []);

    const handleAdd = async () => {
        if (!form.content.trim()) return;
        setAddError(null);
        try {
            const res = await fetch('/api/notes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    from: form.from || 'Anonymous',
                    content: form.content,
                }),
            });
            if (!res.ok) throw new Error('Failed to save note');
            const newNote = await res.json();
            setNotes((prev) => [newNote, ...prev]);
            setForm({ from: '', content: '' });
            setShowAdd(false);
        } catch (err) {
            console.error('Failed to add note:', err);
            setAddError('Failed to save note. Please try again.');
        }
    };

    const handleEdit = async () => {
        if (!editNote) return;
        try {
            const res = await fetch(`/api/notes/${editNote.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: editNote.content,
                    from: editNote.from,
                }),
            });
            if (!res.ok) throw new Error('Failed to update note');
            const updatedNote = await res.json();
            setNotes((prev) => prev.map((n) => n.id === editNote.id ? updatedNote : n));
            setEditNote(null);
        } catch (err) {
            console.error('Failed to update note:', err);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Delete this note?')) {
            try {
                const res = await fetch(`/api/notes/${id}`, { method: 'DELETE' });
                if (!res.ok) throw new Error('Failed to delete note');
                setNotes((prev) => prev.filter((n) => n.id !== id));
            } catch (err) {
                console.error('Failed to delete note:', err);
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Love Notes</h1>
                    <p className="text-sm text-gray-400 mt-1">Write heartfelt messages that she&apos;ll see on the site</p>
                </div>
                <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">
                    <Plus size={16} /> Write a Note
                </button>
            </div>

            {/* Load error */}
            {loadError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">{loadError}</div>
            )}

            {/* Loading skeleton */}
            {isLoading && (
                <div className="space-y-3 animate-pulse">
                    {[1,2,3].map(i => <div key={i} className="h-28 bg-gray-100 rounded-xl" />)}
                </div>
            )}

            {/* Empty state */}
            {!isLoading && !loadError && notes.length === 0 && (
                <div className="text-center py-16 text-gray-400">
                    <Feather size={40} className="mx-auto mb-3 opacity-30" />
                    <p>No notes yet. Write the first one!</p>
                </div>
            )}

            {/* Notes List */}
            <div className="space-y-3">
                <AnimatePresence>
                    {notes.map((note) => (
                        <motion.div
                            key={note.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-white rounded-xl p-5 border border-gray-100 hover:border-gray-200 transition-colors"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-start gap-3 flex-1">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 flex items-center justify-center shrink-0 mt-0.5">
                                        <Feather size={16} className="text-rose-500" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <h4 className="font-medium text-gray-900 text-sm">{note.from}</h4>
                                            <span className="text-xs text-gray-400">{new Date(note.date).toLocaleDateString()}</span>
                                        </div>
                                        <p className="text-sm text-gray-500 mt-1 leading-relaxed">{note.content}</p>
                                    </div>
                                </div>
                                <div className="flex gap-1 shrink-0">
                                    <button onClick={() => setEditNote(note)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                        <Edit3 size={14} className="text-gray-400" />
                                    </button>
                                    <button onClick={() => handleDelete(note.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                        <Trash2 size={14} className="text-red-400" />
                                    </button>
                                </div>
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
                                <h3 className="text-lg font-semibold text-gray-900">Write a Love Note</h3>
                                <button onClick={() => setShowAdd(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-400" /></button>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">From (who&apos;s writing?)</label>
                                    <input type="text" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })}
                                        placeholder="e.g., Your Secret Admirer" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm" />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">Your message</label>
                                    <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
                                        placeholder="Write something from the heart..."
                                        rows={5}
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm resize-none" />
                                </div>
                                {addError && <p className="text-red-500 text-sm">{addError}</p>}
                                <button onClick={handleAdd} className="w-full py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors">
                                    Save Note
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Edit Modal */}
            <AnimatePresence>
                {editNote && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setEditNote(null)}
                    >
                        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl" onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900">Edit Note</h3>
                                <button onClick={() => setEditNote(null)} className="p-1 hover:bg-gray-100 rounded-lg"><X size={18} className="text-gray-400" /></button>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">From</label>
                                    <input type="text" value={editNote.from} onChange={(e) => setEditNote({ ...editNote, from: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm" />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">Message</label>
                                    <textarea value={editNote.content} onChange={(e) => setEditNote({ ...editNote, content: e.target.value })}
                                        rows={5}
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm resize-none" />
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
