'use client';

import { motion } from 'framer-motion';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import {
    TrendingUp,
    TrendingDown,
    ListTodo,
    Target,
    Users,
    MessageSquare,
    ArrowUpRight,
    Clock,
    CheckCircle2,
    Circle,
    Sparkles,
    ChevronRight
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

// Mock data for dashboard stats
const stats = [
    {
        title: 'Total Tasks',
        value: '24',
        change: '+12%',
        trend: 'up',
        icon: ListTodo,
        color: 'from-gold-500 to-gold-600',
        bgColor: 'bg-gold-100',
    },
    {
        title: 'Active Milestones',
        value: '5',
        change: '+2',
        trend: 'up',
        icon: Target,
        color: 'from-saffron-500 to-saffron-600',
        bgColor: 'bg-saffron-100',
    },
    {
        title: 'Lead Pipeline',
        value: '18',
        change: '₹2.5Cr',
        trend: 'up',
        icon: Users,
        color: 'from-indian-green-500 to-indian-green-600',
        bgColor: 'bg-green-100',
    },
    {
        title: 'Feedback Score',
        value: '87%',
        change: '+5%',
        trend: 'up',
        icon: MessageSquare,
        color: 'from-indian-blue-500 to-indian-blue-600',
        bgColor: 'bg-blue-100',
    },
];

const recentActivity = [
    { id: 1, type: 'task', action: 'completed', item: 'Set up CI/CD pipeline', time: '2 hours ago', icon: CheckCircle2, color: 'text-indian-green-500' },
    { id: 2, type: 'milestone', action: 'started', item: 'MVP Launch Phase', time: '4 hours ago', icon: Target, color: 'text-saffron-500' },
    { id: 3, type: 'lead', action: 'added', item: 'Sequoia Capital - $500K potential', time: '6 hours ago', icon: Users, color: 'text-gold-500' },
    { id: 4, type: 'feedback', action: 'received', item: 'User testing report', time: 'Yesterday', icon: MessageSquare, color: 'text-indian-blue-500' },
    { id: 5, type: 'task', action: 'created', item: 'Design landing page', time: 'Yesterday', icon: Circle, color: 'text-gray-400' },
];

const aiInsights = [
    'Based on your task velocity, you\'re on track to complete MVP by March 15th.',
    'Consider following up with 3 leads that haven\'t been contacted in 7+ days.',
    'Your feedback sentiment has improved 12% this week - great progress!',
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
    const { data: session } = useSession();
    const router = useRouter();

    const greeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    };

    return (
        <div className="min-h-screen">
            <TopBar
                title={`${greeting()}, ${session?.user?.name?.split(' ')[0] || 'Founder'}!`}
                subtitle="Here's what's happening with your startup today"
            />

            <motion.div
                className="p-6 space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div key={stat.title} variants={itemVariants}>
                            <GlassCard className="relative overflow-hidden group cursor-pointer">
                                {/* Background gradient decoration */}
                                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity`} />

                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                                        <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                                        <div className="flex items-center gap-1 mt-2">
                                            {stat.trend === 'up' ? (
                                                <TrendingUp className="w-4 h-4 text-indian-green-500" />
                                            ) : (
                                                <TrendingDown className="w-4 h-4 text-red-500" />
                                            )}
                                            <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-indian-green-600' : 'text-red-600'}`}>
                                                {stat.change}
                                            </span>
                                        </div>
                                    </div>
                                    <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                                        <stat.icon className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'initial' }} />
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Activity */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <GlassCard>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-semibold text-gray-800">Recent Activity</h2>
                                <button className="text-sm text-gold-600 hover:text-gold-700 font-medium flex items-center gap-1">
                                    View all
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                {recentActivity.map((activity, index) => (
                                    <motion.div
                                        key={activity.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-cream-100 transition-colors cursor-pointer"
                                    >
                                        <div className={`p-2 rounded-lg bg-cream-100 ${activity.color}`}>
                                            <activity.icon className="w-4 h-4" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-gray-800 truncate">{activity.item}</p>
                                            <p className="text-sm text-gray-500 capitalize">
                                                {activity.type} {activity.action}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-400">
                                            <Clock className="w-4 h-4" />
                                            {activity.time}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* AI Insights */}
                    <motion.div variants={itemVariants}>
                        <GlassCard className="h-full">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="p-2 rounded-lg bg-gradient-to-r from-saffron-500 to-gold-500">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="text-lg font-semibold text-gray-800">AI Insights</h2>
                            </div>

                            <div className="space-y-4">
                                {aiInsights.map((insight, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 + index * 0.1 }}
                                        className="p-4 bg-gradient-to-br from-gold-50 to-saffron-50 rounded-xl border border-gold-200"
                                    >
                                        <p className="text-sm text-gray-700 leading-relaxed">{insight}</p>
                                    </motion.div>
                                ))}
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => router.push('/dashboard/ai-insights')}
                                className="w-full mt-6 py-3 bg-gradient-to-r from-gold-500 to-saffron-500 text-white rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg shadow-gold-500/25"
                            >
                                <Sparkles className="w-4 h-4" />
                                Get More Insights
                            </motion.button>
                        </GlassCard>
                    </motion.div>
                </div>

                {/* Quick Actions */}
                <motion.div variants={itemVariants}>
                    <GlassCard>
                        <h2 className="text-lg font-semibold text-gray-800 mb-6">Quick Actions</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: 'Create Task', href: '/dashboard/tasks', icon: ListTodo, color: 'bg-gold-500' },
                                { label: 'Add Milestone', href: '/dashboard/milestones', icon: Target, color: 'bg-saffron-500' },
                                { label: 'New Lead', href: '/dashboard/leads', icon: Users, color: 'bg-indian-green-500' },
                                { label: 'Generate Pitch', href: '/dashboard/pitch', icon: Sparkles, color: 'bg-indian-blue-500' },
                            ].map((action, index) => (
                                <motion.button
                                    key={action.label}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => router.push(action.href)}
                                    className="flex items-center gap-3 p-4 bg-cream-100 rounded-xl hover:bg-cream-200 transition-colors group"
                                >
                                    <div className={`p-2 rounded-lg ${action.color}`}>
                                        <action.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <span className="font-medium text-gray-700 group-hover:text-gold-700 transition-colors">
                                        {action.label}
                                    </span>
                                    <ArrowUpRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-gold-500 transition-colors" />
                                </motion.button>
                            ))}
                        </div>
                    </GlassCard>
                </motion.div>
            </motion.div>
        </div>
    );
}
