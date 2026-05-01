'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSession } from 'next-auth/react';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import {
    User,
    Bell,
    Shield,
    Palette,
    Globe,
    CreditCard,
    Users,
    LogOut,
    ChevronRight,
    Moon,
    Sun,
    Check,
    Smartphone,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const settingsSections = [
    {
        title: 'Account',
        icon: User,
        items: [
            { label: 'Profile Information', description: 'Update your name, email, and profile picture' },
            { label: 'Password & Security', description: 'Manage your password and 2FA settings' },
            { label: 'Connected Accounts', description: 'Google, GitHub, and other connected services' },
        ],
    },
    {
        title: 'Notifications',
        icon: Bell,
        items: [
            { label: 'Email Notifications', description: 'Daily summary, task reminders, lead alerts' },
            { label: 'Push Notifications', description: 'Browser and mobile notifications' },
            { label: 'In-App Notifications', description: 'Activity feed and mentions' },
        ],
    },
    {
        title: 'Workspace',
        icon: Users,
        items: [
            { label: 'Team Members', description: 'Invite and manage team members' },
            { label: 'Roles & Permissions', description: 'Configure access levels for your team' },
            { label: 'Integrations', description: 'Connect with Slack, Notion, and more' },
        ],
    },
    {
        title: 'Appearance',
        icon: Palette,
        items: [
            { label: 'Theme', description: 'Choose between light, dark, or system theme' },
            { label: 'Display Density', description: 'Comfortable or compact layout' },
            { label: 'Accent Color', description: 'Customize your workspace color' },
        ],
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

function SettingItem({ item }: { item: { label: string; description: string } }) {
    return (
        <motion.div
            whileHover={{ x: 4 }}
            className="flex items-center justify-between p-4 hover:bg-cream-100 rounded-xl cursor-pointer transition-colors"
        >
            <div>
                <p className="font-medium text-gray-800">{item.label}</p>
                <p className="text-sm text-gray-500">{item.description}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
        </motion.div>
    );
}

export default function SettingsPage() {
    const { data: session } = useSession();
    const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');

    return (
        <div className="min-h-screen">
            <TopBar
                title="Settings"
                subtitle="Manage your account and preferences"
                showSearch={false}
            />

            <motion.div
                className="p-6 space-y-6 max-w-4xl"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Profile Card */}
                <motion.div variants={itemVariants}>
                    <GlassCard>
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-gold-400 to-gold-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                                {session?.user?.name?.charAt(0) || 'U'}
                            </div>
                            <div className="flex-1">
                                <h2 className="text-xl font-bold text-gray-800">{session?.user?.name || 'User'}</h2>
                                <p className="text-gray-500">{session?.user?.email}</p>
                                <div className="flex items-center gap-3 mt-2">
                                    <span className="px-3 py-1 bg-gold-100 text-gold-700 text-sm rounded-full font-medium capitalize">
                                        {session?.user?.role || 'Founder'}
                                    </span>
                                    {session?.user?.isPremium && (
                                        <span className="px-3 py-1 bg-gradient-to-r from-gold-500 to-saffron-500 text-white text-sm rounded-full font-medium">
                                            Pro
                                        </span>
                                    )}
                                </div>
                            </div>
                            <AnimatedButton variant="secondary">
                                Edit Profile
                            </AnimatedButton>
                        </div>
                    </GlassCard>
                </motion.div>

                {/* Theme Toggle */}
                <motion.div variants={itemVariants}>
                    <GlassCard>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-xl bg-gold-100">
                                    <Palette className="w-6 h-6 text-gold-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Theme</h3>
                                    <p className="text-sm text-gray-500">Switch between light and dark mode</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 p-1 bg-cream-100 rounded-xl">
                                {[
                                    { id: 'light', icon: Sun },
                                    { id: 'dark', icon: Moon },
                                    { id: 'system', icon: Smartphone },
                                ].map(({ id, icon: Icon }) => (
                                    <button
                                        key={id}
                                        onClick={() => setTheme(id as typeof theme)}
                                        className={cn(
                                            'p-2 rounded-lg transition-all',
                                            theme === id
                                                ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg'
                                                : 'text-gray-500 hover:bg-cream-200'
                                        )}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </GlassCard>
                </motion.div>

                {/* Settings Sections */}
                {settingsSections.map((section, sectionIndex) => (
                    <motion.div key={section.title} variants={itemVariants}>
                        <GlassCard>
                            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gold-100">
                                <div className="p-2 rounded-lg bg-gold-100">
                                    <section.icon className="w-5 h-5 text-gold-600" />
                                </div>
                                <h2 className="text-lg font-semibold text-gray-800">{section.title}</h2>
                            </div>
                            <div className="-mx-4">
                                {section.items.map((item, itemIndex) => (
                                    <SettingItem key={itemIndex} item={item} />
                                ))}
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}

                {/* Danger Zone */}
                <motion.div variants={itemVariants}>
                    <GlassCard className="border-red-200">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-lg bg-red-100">
                                <Shield className="w-5 h-5 text-red-600" />
                            </div>
                            <h2 className="text-lg font-semibold text-gray-800">Danger Zone</h2>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
                            <div>
                                <p className="font-medium text-gray-800">Delete Account</p>
                                <p className="text-sm text-gray-500">Permanently delete your account and all data</p>
                            </div>
                            <AnimatedButton variant="danger">
                                Delete Account
                            </AnimatedButton>
                        </div>
                    </GlassCard>
                </motion.div>
            </motion.div>
        </div>
    );
}
