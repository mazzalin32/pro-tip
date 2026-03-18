'use client';

import { ReactNode, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard, Image, Heart, Feather, Settings,
    LogOut, Menu, X, ChevronRight
} from 'lucide-react';

const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/media', label: 'Photos & Videos', icon: Image },
    { href: '/admin/favorites', label: 'Her Favorites', icon: Heart },
    { href: '/admin/notes', label: 'Love Notes', icon: Feather },
    { href: '/admin/settings', label: 'Site Settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Don't wrap login page in admin layout
    if (pathname === '/admin/login') return <>{children}</>;

    return (
        <div className="min-h-screen flex" style={{ background: 'linear-gradient(135deg, #fafafa, #f0f0f0)' }}>
            {/* Mobile overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/30 z-40 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-72 
        bg-white/80 backdrop-blur-xl border-r border-gray-200/50
        transform transition-transform duration-300 lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
                <div className="p-6 border-b border-gray-200/50">
                    <h1 className="text-xl font-serif text-gray-900">
                        🎀 Agasaro Admin
                    </h1>
                    <p className="text-xs text-gray-400 mt-1">Manage her birthday site</p>
                </div>

                <nav className="p-4 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setSidebarOpen(false)}
                                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                  ${isActive
                                        ? 'bg-gray-900 text-white shadow-lg'
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                                    }
                `}
                            >
                                <Icon size={18} />
                                {item.label}
                                {isActive && <ChevronRight size={14} className="ml-auto" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200/50">
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-all"
                    >
                        <LogOut size={18} />
                        Back to Site
                    </Link>
                </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-h-screen">
                {/* Top bar */}
                <header className="sticky top-0 z-30 bg-white/60 backdrop-blur-xl border-b border-gray-200/50 px-6 py-4 flex items-center gap-4">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            {navItems.find((n) => n.href === pathname)?.label || 'Admin'}
                        </h2>
                    </div>
                </header>

                {/* Page content */}
                <main className="p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
