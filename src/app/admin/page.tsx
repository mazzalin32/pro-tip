'use client';

import { motion } from 'framer-motion';
import { Image, Heart, Feather, Settings, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const quickActions = [
    {
        href: '/admin/media',
        label: 'Photos & Videos',
        description: 'Add, remove, or rearrange her memories',
        icon: Image,
        color: 'from-pink-400 to-rose-400',
    },
    {
        href: '/admin/favorites',
        label: 'Her Favorites',
        description: 'Update songs, movies, quotes she loves',
        icon: Heart,
        color: 'from-purple-400 to-indigo-400',
    },
    {
        href: '/admin/notes',
        label: 'Love Notes',
        description: 'Write or edit heartfelt messages',
        icon: Feather,
        color: 'from-amber-400 to-orange-400',
    },
    {
        href: '/admin/settings',
        label: 'Site Settings',
        description: 'Change theme, countdown, texts, everything',
        icon: Settings,
        color: 'from-teal-400 to-cyan-400',
    },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            {/* Welcome */}
            <div>
                <h1 className="text-3xl font-serif text-gray-900">Welcome back! 🎀</h1>
                <p className="text-gray-500 mt-1">
                    Here you can change anything on Agasaro&apos;s birthday site. Pick what you want to update:
                </p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, i) => {
                    const Icon = action.icon;
                    return (
                        <motion.div
                            key={action.href}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Link
                                href={action.href}
                                className="block p-6 bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all group"
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center shrink-0`}>
                                        <Icon size={22} className="text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">{action.label}</h3>
                                        <p className="text-sm text-gray-400 mt-1">{action.description}</p>
                                    </div>
                                    <ExternalLink size={16} className="text-gray-300 group-hover:text-gray-500 transition-colors mt-1" />
                                </div>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>

            {/* Preview Link */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-2">Preview the site</h3>
                <p className="text-sm text-gray-400 mb-4">See how the birthday experience looks right now</p>
                <Link
                    href="/"
                    target="_blank"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                    <ExternalLink size={14} />
                    Open Birthday Site
                </Link>
            </div>
        </div>
    );
}
