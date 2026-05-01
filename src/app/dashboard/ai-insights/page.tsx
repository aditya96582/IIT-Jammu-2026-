'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import {
    Sparkles,
    Lightbulb,
    Target,
    TrendingUp,
    AlertTriangle,
    CheckCircle2,
    RefreshCw,
    Loader2,
    ChevronRight,
    Zap,
    BarChart3,
    Users,
    ListTodo,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Insight {
    id: string;
    type: 'task' | 'milestone' | 'lead' | 'general';
    priority: 'high' | 'medium' | 'low';
    title: string;
    description: string;
    action?: string;
    actionUrl?: string;
}

const mockInsights: Insight[] = [
    {
        id: '1',
        type: 'task',
        priority: 'high',
        title: 'Task velocity is trending upward',
        description: 'You\'ve completed 28 tasks this week, 40% more than last week. Keep the momentum going!',
        action: 'View Tasks',
        actionUrl: '/dashboard/tasks',
    },
    {
        id: '2',
        type: 'lead',
        priority: 'high',
        title: '3 leads need follow-up',
        description: 'Investor leads from Sequoia, Accel, and Matrix haven\'t been contacted in 7+ days. Follow up to maintain engagement.',
        action: 'View Leads',
        actionUrl: '/dashboard/leads',
    },
    {
        id: '3',
        type: 'milestone',
        priority: 'medium',
        title: 'MVP Launch milestone at 85%',
        description: 'You\'re close to completing the MVP milestone. Consider prioritizing the remaining 3 tasks to hit your target date.',
        action: 'View Milestones',
        actionUrl: '/dashboard/milestones',
    },
    {
        id: '4',
        type: 'general',
        priority: 'medium',
        title: 'Positive feedback trend detected',
        description: 'Customer feedback sentiment has improved by 12% this month. This is a strong signal for product-market fit.',
        action: 'View Analytics',
        actionUrl: '/dashboard/analytics',
    },
    {
        id: '5',
        type: 'lead',
        priority: 'low',
        title: 'New hiring opportunity identified',
        description: 'Based on your task backlog, consider hiring a frontend developer to maintain velocity as you scale.',
        action: 'Add Lead',
        actionUrl: '/dashboard/leads',
    },
];

const suggestedTasks = [
    { title: 'Create investor update email', category: 'operations', priority: 'high', estimatedHours: 2 },
    { title: 'Set up Mixpanel analytics', category: 'product', priority: 'medium', estimatedHours: 4 },
    { title: 'Draft press release for MVP launch', category: 'marketing', priority: 'medium', estimatedHours: 3 },
    { title: 'Schedule demo calls with top 5 leads', category: 'sales', priority: 'high', estimatedHours: 2 },
];

const priorityColors = {
    high: 'bg-saffron-100 text-saffron-700 border-saffron-200',
    medium: 'bg-gold-100 text-gold-700 border-gold-200',
    low: 'bg-green-100 text-indian-green-700 border-green-200',
};

const typeIcons = {
    task: ListTodo,
    milestone: Target,
    lead: Users,
    general: BarChart3,
};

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

function InsightCard({ insight, index }: { insight: Insight; index: number }) {
    const Icon = typeIcons[insight.type];

    return (
        <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.01, y: -2 }}
            className="bg-cream-50 border border-gold-200 rounded-xl p-5 cursor-pointer hover:shadow-lg hover:border-gold-400 transition-all"
        >
            <div className="flex items-start gap-4">
                <div className={cn(
                    'p-3 rounded-xl',
                    insight.priority === 'high' ? 'bg-saffron-100' :
                        insight.priority === 'medium' ? 'bg-gold-100' : 'bg-green-100'
                )}>
                    <Icon className={cn(
                        'w-5 h-5',
                        insight.priority === 'high' ? 'text-saffron-600' :
                            insight.priority === 'medium' ? 'text-gold-600' : 'text-indian-green-600'
                    )} />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h3 className="font-semibold text-gray-800 mb-1">{insight.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">{insight.description}</p>
                        </div>
                        <span className={cn(
                            'px-2.5 py-1 rounded-full text-xs font-medium border shrink-0',
                            priorityColors[insight.priority]
                        )}>
                            {insight.priority}
                        </span>
                    </div>

                    {insight.action && (
                        <motion.button
                            whileHover={{ x: 4 }}
                            className="mt-4 flex items-center gap-2 text-gold-600 hover:text-gold-700 font-medium text-sm"
                        >
                            {insight.action}
                            <ChevronRight className="w-4 h-4" />
                        </motion.button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

export default function AIInsightsPage() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [insights, setInsights] = useState<Insight[]>(mockInsights);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const handleRefresh = async () => {
        setIsGenerating(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsGenerating(false);
    };

    return (
        <div className="min-h-screen">
            <TopBar
                title="AI Insights"
                subtitle="Powered by Gemini AI • Personalized recommendations for your startup"
            />

            <motion.div
                className="p-6 space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Hero Section */}
                <motion.div variants={itemVariants}>
                    <GlassCard className="relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 via-saffron-500/10 to-indian-green-500/10" />
                        <div className="relative flex flex-col md:flex-row items-center gap-6">
                            <div className="p-4 rounded-2xl bg-gradient-to-r from-saffron-500 to-gold-500 shadow-xl shadow-saffron-500/30">
                                <Sparkles className="w-10 h-10 text-white" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                    Your AI-Powered Growth Assistant
                                </h2>
                                <p className="text-gray-600 max-w-2xl">
                                    Gemini AI analyzes your startup data to provide actionable insights,
                                    task suggestions, and strategic recommendations tailored to your journey.
                                </p>
                            </div>
                            <AnimatedButton
                                onClick={handleRefresh}
                                isLoading={isGenerating}
                                icon={<RefreshCw className="w-5 h-5" />}
                            >
                                Refresh Insights
                            </AnimatedButton>
                        </div>
                    </GlassCard>
                </motion.div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: 'Insights Generated', value: '24', icon: Lightbulb, color: 'from-gold-500 to-gold-600' },
                        { label: 'Actions Taken', value: '18', icon: CheckCircle2, color: 'from-indian-green-500 to-indian-green-600' },
                        { label: 'Growth Score', value: '87%', icon: TrendingUp, color: 'from-saffron-500 to-saffron-600' },
                    ].map((stat, index) => (
                        <motion.div key={stat.label} variants={itemVariants}>
                            <GlassCard className="flex items-center gap-4">
                                <div className={cn('p-3 rounded-xl bg-gradient-to-r', stat.color)}>
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                                    <p className="text-sm text-gray-500">{stat.label}</p>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>

                {/* Main Insights */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Insights List */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <GlassCard>
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <Zap className="w-5 h-5 text-saffron-500" />
                                    <h2 className="text-lg font-semibold text-gray-800">Latest Insights</h2>
                                </div>
                                <span className="px-3 py-1 bg-saffron-100 text-saffron-700 rounded-full text-sm font-medium">
                                    {insights.length} new
                                </span>
                            </div>

                            <AnimatePresence>
                                <div className="space-y-4">
                                    {insights.map((insight, index) => (
                                        <InsightCard key={insight.id} insight={insight} index={index} />
                                    ))}
                                </div>
                            </AnimatePresence>
                        </GlassCard>
                    </motion.div>

                    {/* Suggested Tasks */}
                    <motion.div variants={itemVariants}>
                        <GlassCard>
                            <div className="flex items-center gap-2 mb-6">
                                <ListTodo className="w-5 h-5 text-gold-500" />
                                <h2 className="text-lg font-semibold text-gray-800">Suggested Tasks</h2>
                            </div>

                            <div className="space-y-3">
                                {suggestedTasks.map((task, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ scale: 1.02 }}
                                        className="p-4 bg-gradient-to-r from-gold-50 to-cream-50 rounded-xl border border-gold-200 cursor-pointer hover:border-gold-400 transition-all"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <h3 className="font-medium text-gray-800 text-sm">{task.title}</h3>
                                            <Sparkles className="w-4 h-4 text-saffron-500" />
                                        </div>
                                        <div className="flex items-center gap-3 text-xs">
                                            <span className="px-2 py-0.5 bg-cream-200 text-gray-600 rounded-full capitalize">
                                                {task.category}
                                            </span>
                                            <span className={cn(
                                                'px-2 py-0.5 rounded-full',
                                                task.priority === 'high' ? 'bg-saffron-100 text-saffron-700' : 'bg-gold-100 text-gold-700'
                                            )}>
                                                {task.priority}
                                            </span>
                                            <span className="text-gray-400">{task.estimatedHours}h</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full mt-4 py-3 bg-gradient-to-r from-gold-500 to-saffron-500 text-white rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg shadow-gold-500/25"
                            >
                                <Sparkles className="w-4 h-4" />
                                Add All to Backlog
                            </motion.button>
                        </GlassCard>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
