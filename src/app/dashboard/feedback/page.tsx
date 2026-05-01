'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import {
    MessageSquare,
    ThumbsUp,
    ThumbsDown,
    Minus,
    Star,
    TrendingUp,
    Mail,
    Users,
    Globe,
    Plus,
    Filter,
    CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Feedback {
    id: string;
    source: 'survey' | 'interview' | 'support' | 'social';
    content: string;
    sentiment: 'positive' | 'neutral' | 'negative';
    category: string;
    aiScore: number;
    date: string;
    customer?: string;
}

const mockFeedback: Feedback[] = [
    { id: '1', source: 'interview', content: 'The task board is incredibly intuitive. Feels like it was built just for founders!', sentiment: 'positive', category: 'product', aiScore: 92, date: '2 days ago', customer: 'Beta User A' },
    { id: '2', source: 'survey', content: 'Would love to see a mobile app version of this.', sentiment: 'neutral', category: 'feature_request', aiScore: 78, date: '3 days ago', customer: 'Beta User B' },
    { id: '3', source: 'support', content: 'Had trouble connecting my Google account initially, but support resolved it quickly.', sentiment: 'neutral', category: 'support', aiScore: 65, date: '5 days ago', customer: 'Beta User C' },
    { id: '4', source: 'social', content: '@StartupOps is a game changer for my workflow. Highly recommend to all founders!', sentiment: 'positive', category: 'testimonial', aiScore: 95, date: '1 week ago', customer: '@founder_priya' },
    { id: '5', source: 'interview', content: 'The AI insights saved me hours of analysis. Worth every penny.', sentiment: 'positive', category: 'product', aiScore: 88, date: '1 week ago', customer: 'Beta User D' },
];

const sentimentIcons = {
    positive: ThumbsUp,
    neutral: Minus,
    negative: ThumbsDown,
};

const sentimentColors = {
    positive: 'text-indian-green-500 bg-green-100',
    neutral: 'text-gold-500 bg-gold-100',
    negative: 'text-red-500 bg-red-100',
};

const sourceIcons = {
    survey: Mail,
    interview: Users,
    support: MessageSquare,
    social: Globe,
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

function FeedbackCard({ feedback }: { feedback: Feedback }) {
    const SentimentIcon = sentimentIcons[feedback.sentiment];
    const SourceIcon = sourceIcons[feedback.source];

    return (
        <motion.div
            variants={itemVariants}
            whileHover={{ y: -2 }}
            className="bg-cream-50 border border-gold-200 rounded-xl p-5 hover:shadow-lg hover:border-gold-400 transition-all"
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-cream-200 rounded-lg">
                        <SourceIcon className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                        <span className="text-sm font-medium text-gray-700 capitalize">{feedback.source}</span>
                        {feedback.customer && (
                            <span className="text-xs text-gray-400 block">{feedback.customer}</span>
                        )}
                    </div>
                </div>
                <div className={cn('p-2 rounded-lg', sentimentColors[feedback.sentiment])}>
                    <SentimentIcon className="w-4 h-4" />
                </div>
            </div>

            <p className="text-gray-700 mb-4 leading-relaxed">&ldquo;{feedback.content}&rdquo;</p>

            <div className="flex items-center justify-between pt-3 border-t border-gold-100">
                <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-cream-200 text-gray-600 text-xs rounded-full capitalize">
                        {feedback.category.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-gray-400">{feedback.date}</span>
                </div>
                <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-gold-500" />
                    <span className="font-semibold text-gray-700">{feedback.aiScore}</span>
                </div>
            </div>
        </motion.div>
    );
}

export default function FeedbackPage() {
    const [feedback] = useState<Feedback[]>(mockFeedback);
    const [activeFilter, setActiveFilter] = useState<string>('all');

    const filteredFeedback = activeFilter === 'all'
        ? feedback
        : feedback.filter(f => f.sentiment === activeFilter);

    const sentimentStats = {
        positive: feedback.filter(f => f.sentiment === 'positive').length,
        neutral: feedback.filter(f => f.sentiment === 'neutral').length,
        negative: feedback.filter(f => f.sentiment === 'negative').length,
    };

    const avgScore = Math.round(feedback.reduce((a, f) => a + f.aiScore, 0) / feedback.length);

    return (
        <div className="min-h-screen">
            <TopBar
                title="Feedback & Validation"
                subtitle={`${feedback.length} feedback items • ${avgScore}% validation score`}
                actionButton={{
                    label: 'Add Feedback',
                    onClick: () => { },
                }}
            />

            <motion.div
                className="p-6 space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Total Feedback', value: feedback.length, icon: MessageSquare, color: 'bg-gold-500' },
                        { label: 'Positive', value: sentimentStats.positive, icon: ThumbsUp, color: 'bg-indian-green-500' },
                        { label: 'Neutral', value: sentimentStats.neutral, icon: Minus, color: 'bg-saffron-500' },
                        { label: 'Validation Score', value: `${avgScore}%`, icon: Star, color: 'bg-indian-blue-500' },
                    ].map((stat, index) => (
                        <motion.div key={stat.label} variants={itemVariants}>
                            <GlassCard className="flex items-center gap-4">
                                <div className={cn('p-3 rounded-xl', stat.color)}>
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

                {/* Filters */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 p-1 bg-cream-100 rounded-xl">
                        {['all', 'positive', 'neutral', 'negative'].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={cn(
                                    'px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize',
                                    activeFilter === filter
                                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg'
                                        : 'text-gray-600 hover:bg-cream-200'
                                )}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Feedback Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredFeedback.map((item) => (
                        <FeedbackCard key={item.id} feedback={item} />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
