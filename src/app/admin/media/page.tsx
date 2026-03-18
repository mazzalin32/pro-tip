'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, GripVertical, Upload, X, ImageIcon, Video, Link as LinkIcon, FolderOpen, Check } from 'lucide-react';

interface MediaItem {
    id: string;
    url: string;
    type: 'image' | 'video';
    caption: string;
}

export default function MediaManager() {
    const [media, setMedia] = useState<MediaItem[]>([]);
    const [showUpload, setShowUpload] = useState(false);
    const [uploadMode, setUploadMode] = useState<'file' | 'url'>('file');
    const [newUrl, setNewUrl] = useState('');
    const [newCaption, setNewCaption] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const [isImporting, setIsImporting] = useState(false);
    const [importSuccess, setImportSuccess] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setIsLoading(true);
        fetch('/api/media')
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json(); })
            .then(data => {
                if (Array.isArray(data)) {
                    setMedia(data);
                } else {
                    console.error('API returned non-array data:', data);
                    setError('Failed to load media: Invalid data format');
                }
            })
            .catch(err => {
                console.error('Failed to load media:', err);
                setError('Failed to load media. Please try again later.');
            })
            .finally(() => setIsLoading(false));
    }, []);

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to remove this photo?')) {
            // Local images (not yet imported to DB) can just be removed from state
            if (id.startsWith('local-')) {
                setMedia((prev) => prev.filter((m) => m.id !== id));
                return;
            }
            try {
                const res = await fetch(`/api/media/${id}`, { method: 'DELETE' });
                if (!res.ok) throw new Error('Delete failed');
                setMedia((prev) => prev.filter((m) => m.id !== id));
            } catch (err) {
                console.error('Failed to delete media:', err);
                setError('Failed to delete item. Try importing it first, then delete.');
            }
        }
    };

    const handleCaptionSave = async (id: string, caption: string) => {
        // Local images aren't in DB yet — just update state
        if (id.startsWith('local-')) {
            setMedia((prev) => prev.map((m) => m.id === id ? { ...m, caption } : m));
            setEditingId(null);
            return;
        }
        try {
            await fetch(`/api/media/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ caption }),
            });
            setMedia((prev) => prev.map((m) => m.id === id ? { ...m, caption } : m));
        } catch (err) {
            console.error('Failed to update caption:', err);
        }
        setEditingId(null);
    };

    const handleFileUpload = async (files: FileList | null) => {
        if (!files || files.length === 0) return;
        setIsUploading(true);

        for (const file of Array.from(files)) {
            try {
                const formData = new FormData();
                formData.append('file', file);

                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });
                const { url, type } = await uploadRes.json();

                // Create media entry
                const res = await fetch('/api/media', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        url,
                        type: type || 'image',
                        caption: newCaption || '',
                        order: media.length,
                    }),
                });
                const newItem = await res.json();
                setMedia(prev => [...prev, newItem]);
            } catch (err) {
                console.error('Failed to upload file:', err);
            }
        }

        setIsUploading(false);
        setShowUpload(false);
        setNewCaption('');
    };

    const handleUrlAdd = async () => {
        if (!newUrl.trim()) return;
        try {
            const isVideo = newUrl.match(/\.(mp4|webm|ogg)(\?|$)/i);
            const res = await fetch('/api/media', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    url: newUrl,
                    type: isVideo ? 'video' : 'image',
                    caption: newCaption,
                    order: media.length,
                }),
            });
            const newItem = await res.json();
            setMedia(prev => [...prev, newItem]);
            setShowUpload(false);
            setNewUrl('');
            setNewCaption('');
        } catch (err) {
            console.error('Failed to add media:', err);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        handleFileUpload(e.dataTransfer.files);
    };

    const handleImportFromFolder = async () => {
        setIsImporting(true);
        setImportSuccess(null);
        setError(null);
        try {
            const res = await fetch('/api/media/import', { method: 'POST' });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Import failed');
            setImportSuccess(data.message);
            // Reload media list
            const mediaRes = await fetch('/api/media');
            const mediaData = await mediaRes.json();
            if (Array.isArray(mediaData)) setMedia(mediaData);
            setTimeout(() => setImportSuccess(null), 4000);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to import images');
        } finally {
            setIsImporting(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Photos & Videos</h1>
                    <p className="text-sm text-gray-400 mt-1">
                        Upload photos and videos. These show up in the Memories section and Gallery.
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button
                        onClick={handleImportFromFolder}
                        disabled={isImporting}
                        className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-60"
                    >
                        {isImporting ? (
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : importSuccess ? (
                            <Check size={16} />
                        ) : (
                            <FolderOpen size={16} />
                        )}
                        {isImporting ? 'Importing...' : importSuccess ? 'Done!' : 'Import from images/'}
                    </button>
                    <button
                        onClick={() => setShowUpload(true)}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"
                    >
                        <Plus size={16} />
                        Add New
                    </button>
                </div>
            </div>

            {/* Import success message */}
            {importSuccess && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                    <Check size={14} />
                    {importSuccess}
                </div>
            )}

            {/* Upload Modal */}
            <AnimatePresence>
                {showUpload && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setShowUpload(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-gray-900">Add Photo or Video</h3>
                                <button onClick={() => setShowUpload(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                                    <X size={18} className="text-gray-400" />
                                </button>
                            </div>

                            {/* Mode Switcher */}
                            <div className="flex gap-2 mb-6">
                                <button
                                    onClick={() => setUploadMode('file')}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${uploadMode === 'file' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600'}`}
                                >
                                    <Upload size={14} />
                                    Upload File
                                </button>
                                <button
                                    onClick={() => setUploadMode('url')}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${uploadMode === 'url' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600'}`}
                                >
                                    <LinkIcon size={14} />
                                    Paste URL
                                </button>
                            </div>

                            {uploadMode === 'file' ? (
                                <>
                                    {/* Drag & Drop Zone */}
                                    <div
                                        onDragEnter={handleDrag}
                                        onDragLeave={handleDrag}
                                        onDragOver={handleDrag}
                                        onDrop={handleDrop}
                                        onClick={() => fileInputRef.current?.click()}
                                        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${dragActive
                                                ? 'border-gray-900 bg-gray-50'
                                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                            }`}
                                    >
                                        <Upload size={32} className="mx-auto mb-3 text-gray-300" />
                                        <p className="text-sm text-gray-500 font-medium">
                                            {isUploading ? 'Uploading...' : 'Click or drag photos here'}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP, GIF, MP4</p>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            multiple
                                            accept="image/*,video/*"
                                            className="hidden"
                                            onChange={(e) => handleFileUpload(e.target.files)}
                                        />
                                    </div>
                                </>
                            ) : (
                                <div>
                                    <label className="text-sm text-gray-500 mb-1 block">Media URL</label>
                                    <input
                                        type="text"
                                        value={newUrl}
                                        onChange={(e) => setNewUrl(e.target.value)}
                                        placeholder="https://example.com/image.jpg"
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm"
                                    />
                                </div>
                            )}

                            <div className="mt-4">
                                <label className="text-sm text-gray-500 mb-1 block">Caption (optional)</label>
                                <input
                                    type="text"
                                    value={newCaption}
                                    onChange={(e) => setNewCaption(e.target.value)}
                                    placeholder="Write something sweet..."
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-gray-400 outline-none text-sm"
                                />
                            </div>

                            {uploadMode === 'url' && (
                                <button
                                    onClick={handleUrlAdd}
                                    className="mt-6 w-full py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"
                                >
                                    Add to Gallery
                                </button>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Media Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <AnimatePresence>
                {media.map((item, i) => (
                    <motion.div
                        key={item.id ?? `media-${i}`}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="group relative bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all"
                    >
                        {/* Image/video preview */}
                        <div className="aspect-square relative">
                            {item.type === 'video' ? (
                                <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                                    <video src={item.url} className="w-full h-full object-cover" muted />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center">
                                            <Video size={18} className="text-gray-800 ml-0.5" />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <img src={item.url} alt={item.caption} className="w-full h-full object-cover" />
                            )}

                            {/* Overlay controls */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <div className="flex gap-2">
                                    <button className="p-2 bg-white/90 rounded-lg hover:bg-white transition-colors">
                                        <GripVertical size={16} className="text-gray-600" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2 bg-red-500/90 rounded-lg hover:bg-red-500 transition-colors"
                                    >
                                        <Trash2 size={16} className="text-white" />
                                    </button>
                                </div>
                            </div>

                            {/* Type badge */}
                            <div className="absolute top-2 left-2">
                                {item.type === 'video' ? (
                                    <span className="bg-purple-500/80 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                                        <Video size={10} /> Video
                                    </span>
                                ) : (
                                    <span className="bg-blue-500/80 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                                        <ImageIcon size={10} /> Photo
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Caption */}
                        <div className="p-3">
                            {editingId === item.id ? (
                                <input
                                    type="text"
                                    defaultValue={item.caption}
                                    onBlur={(e) => handleCaptionSave(item.id, e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleCaptionSave(item.id, (e.target as HTMLInputElement).value)}
                                    className="w-full text-xs border border-gray-200 rounded-lg px-2 py-1 outline-none focus:border-gray-400"
                                    autoFocus
                                />
                            ) : (
                                <p
                                    className="text-xs text-gray-500 truncate cursor-pointer hover:text-gray-700"
                                    onClick={() => setEditingId(item.id)}
                                >
                                    {item.caption || 'Click to add caption...'}
                                </p>
                            )}
                        </div>
                    </motion.div>
                ))}
                </AnimatePresence>
            </div>

            {/* Empty state */}
            {!isLoading && media.length === 0 && !error && (
                <div className="text-center py-20 text-gray-400">
                    <ImageIcon size={48} className="mx-auto mb-4 opacity-30" />
                    <p>No photos yet. Add some beautiful memories!</p>
                </div>
            )}

            {/* Error state */}
            {error && (
                <div className="text-center py-20">
                    <p className="text-red-500 font-medium">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 text-sm text-gray-600 hover:text-gray-900 underline"
                    >
                        Try Refreshing
                    </button>
                </div>
            )}

            {/* Loading state */}
            {isLoading && media.length === 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-pulse">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-square bg-gray-100 rounded-xl" />
                    ))}
                </div>
            )}
        </div>
    );
}
