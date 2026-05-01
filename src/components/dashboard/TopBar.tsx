'use client';

import { motion } from 'framer-motion';
import { useSession } from 'next-auth/react';
import { Bell, Search, Plus, Sparkles } from 'lucide-react';
import AnimatedButton from '@/components/ui/AnimatedButton';

interface TopBarProps {
    title: string;
    subtitle?: string;
    showSearch?: boolean;
    actionButton?: {
        label: string;
        onClick: () => void;
        icon?: React.ReactNode;
    };
}

export default function TopBar({
    title,
    subtitle,
    showSearch = true,
    actionButton
}: TopBarProps) {
    const { data: session } = useSession();

    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-0 z-40 bg-cream-50/80 backdrop-blur-lg border-b border-gold-200"
        >
            <div className="px-6 py-4 flex items-center justify-between">
                {/* Title Section */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
                    {subtitle && (
                        <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
                    )}
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4">
                    {/* Search */}
                    {showSearch && (
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-64 pl-10 pr-4 py-2 bg-cream-100 border border-gold-200 rounded-xl text-sm focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                            />
                            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-xs bg-cream-200 px-1.5 py-0.5 rounded text-gray-500">
                                ⌘K
                            </kbd>
                        </div>
                    )}

                    {/* AI Quick Action */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 bg-gradient-to-r from-saffron-500 to-gold-500 rounded-xl text-white shadow-lg shadow-saffron-500/25"
                    >
                        <Sparkles className="w-5 h-5" />
                    </motion.button>

                    {/* Notifications */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative p-2 bg-cream-100 rounded-xl text-gray-600 hover:bg-cream-200 transition-colors"
                    >
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-saffron-500 rounded-full" />
                    </motion.button>

                    {/* Action Button */}
                    {actionButton && (
                        <AnimatedButton
                            onClick={actionButton.onClick}
                            icon={actionButton.icon || <Plus className="w-5 h-5" />}
                            size="md"
                        >
                            {actionButton.label}
                        </AnimatedButton>
                    )}

                    {/* User Avatar */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="w-10 h-10 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 flex items-center justify-center text-white font-semibold cursor-pointer shadow-lg shadow-gold-500/25"
                    >
                        {session?.user?.name?.charAt(0) || 'U'}
                    </motion.div>
                </div>
            </div>
        </motion.header>
    );
}
