'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { cn } from '@/lib/utils';
import {
    Rocket,
    LayoutDashboard,
    ListTodo,
    Target,
    Users,
    MessageSquare,
    BarChart3,
    Sparkles,
    PresentationIcon,
    CreditCard,
    Settings,
    LogOut,
    ChevronRight,
    Crown
} from 'lucide-react';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', href: '/dashboard/tasks', icon: ListTodo },
    { name: 'Milestones', href: '/dashboard/milestones', icon: Target },
    { name: 'Leads', href: '/dashboard/leads', icon: Users },
    { name: 'Feedback', href: '/dashboard/feedback', icon: MessageSquare },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
];

const aiFeatures = [
    { name: 'AI Insights', href: '/dashboard/ai-insights', icon: Sparkles },
    { name: 'Pitch Generator', href: '/dashboard/pitch', icon: PresentationIcon },
];

const bottomNav = [
    { name: 'Subscription', href: '/dashboard/subscription', icon: CreditCard },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { data: session } = useSession();

    const isActive = (href: string) => {
        if (href === '/dashboard') {
            return pathname === '/dashboard';
        }
        return pathname.startsWith(href);
    };

    return (
        <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            className="fixed left-0 top-0 h-screen w-72 bg-gradient-to-b from-cream-50 to-cream-100 border-r border-gold-200 flex flex-col z-50"
        >
            {/* Logo */}
            <div className="p-6 border-b border-gold-200">
                <Link href="/dashboard" className="flex items-center gap-3 group">
                    <motion.div
                        className="w-11 h-11 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/30"
                        whileHover={{ scale: 1.05, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Rocket className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                        <span className="text-xl font-bold text-gradient-gold">StartupOps</span>
                        <p className="text-xs text-gray-500">Founder Operating System</p>
                    </div>
                </Link>
            </div>

            {/* Main Navigation */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                <div className="mb-4">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3">
                        Main
                    </span>
                </div>

                {navigation.map((item, index) => {
                    const active = isActive(item.href);
                    return (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Link
                                href={item.href}
                                className={cn(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-200 group',
                                    active
                                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg shadow-gold-500/25'
                                        : 'text-gray-600 hover:bg-cream-200 hover:text-gold-700'
                                )}
                            >
                                <item.icon className={cn(
                                    'w-5 h-5 transition-transform group-hover:scale-110',
                                    active ? 'text-white' : 'text-gold-500'
                                )} />
                                <span>{item.name}</span>
                                {active && (
                                    <ChevronRight className="w-4 h-4 ml-auto" />
                                )}
                            </Link>
                        </motion.div>
                    );
                })}

                {/* AI Features Section */}
                <div className="mt-6 mb-4">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 flex items-center gap-2">
                        <Sparkles className="w-3 h-3 text-saffron-500" />
                        AI Powered
                    </span>
                </div>

                {aiFeatures.map((item, index) => {
                    const active = isActive(item.href);
                    return (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: (navigation.length + index) * 0.05 }}
                        >
                            <Link
                                href={item.href}
                                className={cn(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-200 group relative',
                                    active
                                        ? 'bg-gradient-to-r from-saffron-500 to-gold-500 text-white shadow-lg shadow-saffron-500/25'
                                        : 'text-gray-600 hover:bg-cream-200 hover:text-gold-700'
                                )}
                            >
                                <item.icon className={cn(
                                    'w-5 h-5 transition-transform group-hover:scale-110',
                                    active ? 'text-white' : 'text-saffron-500'
                                )} />
                                <span>{item.name}</span>
                                {!session?.user?.isPremium && (
                                    <Crown className="w-4 h-4 text-gold-400 ml-auto" />
                                )}
                            </Link>
                        </motion.div>
                    );
                })}
            </nav>

            {/* Bottom Navigation */}
            <div className="p-4 border-t border-gold-200 space-y-1">
                {bottomNav.map((item) => {
                    const active = isActive(item.href);
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-200',
                                active
                                    ? 'bg-gold-100 text-gold-700'
                                    : 'text-gray-600 hover:bg-cream-200 hover:text-gold-700'
                            )}
                        >
                            <item.icon className="w-5 h-5 text-gold-500" />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}

                <button
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                >
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                </button>
            </div>

            {/* User Profile */}
            {session?.user && (
                <div className="p-4 border-t border-gold-200">
                    <div className="flex items-center gap-3 p-3 bg-cream-100 rounded-xl">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 flex items-center justify-center text-white font-semibold">
                            {session.user.name?.charAt(0) || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-800 truncate">
                                {session.user.name}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                                {session.user.role || 'Founder'}
                            </p>
                        </div>
                        {session.user.isPremium && (
                            <Crown className="w-5 h-5 text-gold-500" />
                        )}
                    </div>
                </div>
            )}
        </motion.aside>
    );
}
