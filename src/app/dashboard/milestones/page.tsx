'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import {
    Target,
    Plus,
    Calendar,
    CheckCircle2,
    Clock,
    MoreHorizontal,
    ArrowRight,
    TrendingUp,
    X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Milestone {
    id: string;
    title: string;
    description: string;
    targetDate: string;
    progress: number;
    status: 'not_started' | 'in_progress' | 'completed';
    keyResults: string[];
}

const mockMilestones: Milestone[] = [
    {
        id: '1',
        title: 'MVP Launch',
        description: 'Ship the minimum viable product with core features',
        targetDate: '2026-03-15',
        progress: 85,
        status: 'in_progress',
        keyResults: ['Core auth system', 'Dashboard UI', 'Task management', 'Lead pipeline'],
    },
    {
        id: '2',
        title: 'User Testing Phase',
        description: 'Conduct user testing with 50+ beta users',
        targetDate: '2026-04-01',
        progress: 60,
        status: 'in_progress',
        keyResults: ['Recruit 50 beta users', 'Collect feedback', 'Analyze NPS score', 'Iterate on UX'],
    },
    {
        id: '3',
        title: 'Seed Round Close',
        description: 'Close seed funding round at target valuation',
        targetDate: '2026-05-15',
        progress: 40,
        status: 'in_progress',
        keyResults: ['Pitch 20 investors', 'Get 3 term sheets', 'Due diligence', 'Wire transfer'],
    },
    {
        id: '4',
        title: 'Public Beta Launch',
        description: 'Launch public beta with marketing campaign',
        targetDate: '2026-06-01',
        progress: 0,
        status: 'not_started',
        keyResults: ['Landing page', 'PR campaign', 'Product Hunt launch', '500 signups'],
    },
];

const statusColors = {
    not_started: 'bg-gray-400',
    in_progress: 'bg-saffron-500',
    completed: 'bg-indian-green-500',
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

function MilestoneCard({ milestone, index }: { milestone: Milestone; index: number }) {
    const daysLeft = Math.ceil((new Date(milestone.targetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

    return (
        <motion.div
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="bg-cream-50 border border-gold-200 rounded-2xl p-6 hover:shadow-xl hover:border-gold-400 transition-all"
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className={cn('w-3 h-3 rounded-full', statusColors[milestone.status])} />
                    <span className="text-sm font-medium text-gray-500 capitalize">
                        {milestone.status.replace('_', ' ')}
                    </span>
                </div>
                <button className="p-1 hover:bg-cream-200 rounded-lg transition-colors">
                    <MoreHorizontal className="w-5 h-5 text-gray-400" />
                </button>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">{milestone.title}</h3>
            <p className="text-gray-600 mb-4">{milestone.description}</p>

            {/* Progress Bar */}
            <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500">Progress</span>
                    <span className="text-sm font-semibold text-gray-800">{milestone.progress}%</span>
                </div>
                <div className="h-2 bg-cream-200 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-gold-500 to-saffron-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${milestone.progress}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                    />
                </div>
            </div>

            {/* Key Results */}
            <div className="space-y-2 mb-4">
                {milestone.keyResults.map((kr, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className={cn(
                            'w-4 h-4',
                            i < Math.floor(milestone.keyResults.length * (milestone.progress / 100))
                                ? 'text-indian-green-500'
                                : 'text-gray-300'
                        )} />
                        <span className={cn(
                            'text-sm',
                            i < Math.floor(milestone.keyResults.length * (milestone.progress / 100))
                                ? 'text-gray-700'
                                : 'text-gray-400'
                        )}>
                            {kr}
                        </span>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gold-100">
                <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-500">
                        {new Date(milestone.targetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                </div>
                <div className={cn(
                    'flex items-center gap-1 text-sm font-medium',
                    daysLeft < 7 ? 'text-saffron-600' : 'text-gray-500'
                )}>
                    <Clock className="w-4 h-4" />
                    {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
                </div>
            </div>
        </motion.div>
    );
}

export default function MilestonesPage() {
    const [milestones] = useState<Milestone[]>(mockMilestones);

    const overallProgress = Math.round(
        milestones.reduce((acc, m) => acc + m.progress, 0) / milestones.length
    );

    return (
        <div className="min-h-screen">
            <TopBar
                title="Milestones"
                subtitle="Track your startup journey with key milestones"
                actionButton={{
                    label: 'Add Milestone',
                    onClick: () => { },
                }}
            />

            <motion.div
                className="p-6 space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Overview Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Total Milestones', value: milestones.length, icon: Target, color: 'bg-gold-500' },
                        { label: 'In Progress', value: milestones.filter(m => m.status === 'in_progress').length, icon: TrendingUp, color: 'bg-saffron-500' },
                        { label: 'Completed', value: milestones.filter(m => m.status === 'completed').length, icon: CheckCircle2, color: 'bg-indian-green-500' },
                        { label: 'Overall Progress', value: `${overallProgress}%`, icon: Target, color: 'bg-indian-blue-500' },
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

                {/* Milestones Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {milestones.map((milestone, index) => (
                        <MilestoneCard key={milestone.id} milestone={milestone} index={index} />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
