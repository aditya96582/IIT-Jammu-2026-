'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import {
    TrendingUp,
    TrendingDown,
    Target,
    Users,
    CheckCircle2,
    Clock,
    DollarSign,
    BarChart3,
    PieChartIcon,
    Activity,
    Download,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock data for charts
const taskTrends = [
    { name: 'Week 1', completed: 12, created: 15, velocity: 80 },
    { name: 'Week 2', completed: 18, created: 14, velocity: 90 },
    { name: 'Week 3', completed: 15, created: 20, velocity: 75 },
    { name: 'Week 4', completed: 22, created: 18, velocity: 95 },
    { name: 'Week 5', completed: 28, created: 22, velocity: 110 },
    { name: 'Week 6', completed: 25, created: 16, velocity: 105 },
];

const leadsByStage = [
    { name: 'Prospecting', value: 8, color: '#9ca3af' },
    { name: 'Engagement', value: 5, color: '#d4af37' },
    { name: 'Diligence', value: 3, color: '#ff9933' },
    { name: 'Negotiation', value: 2, color: '#000080' },
    { name: 'Closed Won', value: 4, color: '#138808' },
];

const feedbackSentiment = [
    { name: 'Jan', positive: 65, neutral: 25, negative: 10 },
    { name: 'Feb', positive: 70, neutral: 20, negative: 10 },
    { name: 'Mar', positive: 75, neutral: 18, negative: 7 },
    { name: 'Apr', positive: 72, neutral: 22, negative: 6 },
    { name: 'May', positive: 80, neutral: 15, negative: 5 },
    { name: 'Jun', positive: 85, neutral: 12, negative: 3 },
];

const milestoneProgress = [
    { name: 'MVP Launch', progress: 85, target: 100, daysLeft: 15 },
    { name: 'User Testing', progress: 60, target: 100, daysLeft: 30 },
    { name: 'Seed Raise', progress: 40, target: 100, daysLeft: 60 },
    { name: 'Beta Launch', progress: 20, target: 100, daysLeft: 90 },
];

const kpiCards = [
    {
        title: 'Task Velocity',
        value: '105%',
        change: '+15%',
        trend: 'up',
        icon: Activity,
        description: 'Tasks completed vs. target',
        color: 'from-gold-500 to-gold-600',
    },
    {
        title: 'Lead Conversion',
        value: '28%',
        change: '+8%',
        trend: 'up',
        icon: TrendingUp,
        description: 'Leads to closed won',
        color: 'from-indian-green-500 to-indian-green-600',
    },
    {
        title: 'Validation Score',
        value: '87',
        change: '+12',
        trend: 'up',
        icon: Target,
        description: 'Based on feedback analysis',
        color: 'from-saffron-500 to-saffron-600',
    },
    {
        title: 'Burn Rate',
        value: '₹2.5L',
        change: '-10%',
        trend: 'down',
        icon: DollarSign,
        description: 'Monthly expenses',
        color: 'from-indian-blue-500 to-indian-blue-600',
    },
];

const COLORS = ['#9ca3af', '#d4af37', '#ff9933', '#000080', '#138808'];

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

export default function AnalyticsPage() {
    const [timeRange, setTimeRange] = useState('6m');

    return (
        <div className="min-h-screen">
            <TopBar
                title="Analytics Dashboard"
                subtitle="Real-time insights and investor-ready metrics"
                actionButton={{
                    label: 'Export Report',
                    onClick: () => { },
                    icon: <Download className="w-5 h-5" />,
                }}
            />

            <motion.div
                className="p-6 space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Time Range Selector */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 p-1 bg-cream-100 rounded-xl">
                        {['1m', '3m', '6m', '1y', 'All'].map((range) => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range)}
                                className={cn(
                                    'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                                    timeRange === range
                                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg'
                                        : 'text-gray-600 hover:bg-cream-200'
                                )}
                            >
                                {range}
                            </button>
                        ))}
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {kpiCards.map((kpi, index) => (
                        <motion.div key={kpi.title} variants={itemVariants}>
                            <GlassCard className="relative overflow-hidden group">
                                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${kpi.color} rounded-full blur-3xl opacity-20`} />

                                <div className="flex items-start justify-between mb-4">
                                    <div className={`p-3 rounded-xl bg-gradient-to-r ${kpi.color}`}>
                                        <kpi.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <div className={cn(
                                        'flex items-center gap-1 text-sm font-semibold',
                                        kpi.trend === 'up' ? 'text-indian-green-600' : 'text-red-600'
                                    )}>
                                        {kpi.trend === 'up' ? (
                                            <TrendingUp className="w-4 h-4" />
                                        ) : (
                                            <TrendingDown className="w-4 h-4" />
                                        )}
                                        {kpi.change}
                                    </div>
                                </div>

                                <p className="text-3xl font-bold text-gray-800 mb-1">{kpi.value}</p>
                                <p className="text-sm text-gray-500">{kpi.title}</p>
                                <p className="text-xs text-gray-400 mt-1">{kpi.description}</p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>

                {/* Charts Row 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Task Velocity Chart */}
                    <motion.div variants={itemVariants}>
                        <GlassCard>
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <BarChart3 className="w-5 h-5 text-gold-500" />
                                    <h2 className="text-lg font-semibold text-gray-800">Task Trends</h2>
                                </div>
                            </div>
                            <ResponsiveContainer width="100%" height={280}>
                                <AreaChart data={taskTrends}>
                                    <defs>
                                        <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#138808" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#138808" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#fef08a" />
                                    <XAxis dataKey="name" tick={{ fill: '#6b7280' }} />
                                    <YAxis tick={{ fill: '#6b7280' }} />
                                    <Tooltip
                                        contentStyle={{
                                            background: '#fffdf7',
                                            border: '1px solid #fef08a',
                                            borderRadius: '12px',
                                        }}
                                    />
                                    <Legend />
                                    <Area
                                        type="monotone"
                                        dataKey="completed"
                                        stroke="#138808"
                                        fillOpacity={1}
                                        fill="url(#colorCompleted)"
                                        name="Completed"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="created"
                                        stroke="#d4af37"
                                        fillOpacity={1}
                                        fill="url(#colorCreated)"
                                        name="Created"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </GlassCard>
                    </motion.div>

                    {/* Lead Distribution Pie Chart */}
                    <motion.div variants={itemVariants}>
                        <GlassCard>
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <PieChartIcon className="w-5 h-5 text-saffron-500" />
                                    <h2 className="text-lg font-semibold text-gray-800">Lead Distribution</h2>
                                </div>
                            </div>
                            <ResponsiveContainer width="100%" height={280}>
                                <PieChart>
                                    <Pie
                                        data={leadsByStage}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {leadsByStage.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            background: '#fffdf7',
                                            border: '1px solid #fef08a',
                                            borderRadius: '12px',
                                        }}
                                    />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </GlassCard>
                    </motion.div>
                </div>

                {/* Milestone Progress */}
                <motion.div variants={itemVariants}>
                    <GlassCard>
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <Target className="w-5 h-5 text-indian-blue-500" />
                                <h2 className="text-lg font-semibold text-gray-800">Milestone Progress</h2>
                            </div>
                        </div>
                        <div className="space-y-6">
                            {milestoneProgress.map((milestone, index) => (
                                <motion.div
                                    key={milestone.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-medium text-gray-800">{milestone.name}</span>
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm text-gray-500">
                                                <Clock className="w-4 h-4 inline mr-1" />
                                                {milestone.daysLeft} days left
                                            </span>
                                            <span className="font-semibold text-gold-600">{milestone.progress}%</span>
                                        </div>
                                    </div>
                                    <div className="h-3 bg-cream-200 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-gold-500 to-saffron-500 rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${milestone.progress}%` }}
                                            transition={{ duration: 1, delay: index * 0.2 }}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </GlassCard>
                </motion.div>

                {/* Feedback Sentiment */}
                <motion.div variants={itemVariants}>
                    <GlassCard>
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <Users className="w-5 h-5 text-indian-green-500" />
                                <h2 className="text-lg font-semibold text-gray-800">Feedback Sentiment Trends</h2>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={feedbackSentiment}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#fef08a" />
                                <XAxis dataKey="name" tick={{ fill: '#6b7280' }} />
                                <YAxis tick={{ fill: '#6b7280' }} />
                                <Tooltip
                                    contentStyle={{
                                        background: '#fffdf7',
                                        border: '1px solid #fef08a',
                                        borderRadius: '12px',
                                    }}
                                />
                                <Legend />
                                <Bar dataKey="positive" stackId="a" fill="#138808" name="Positive" radius={[0, 0, 0, 0]} />
                                <Bar dataKey="neutral" stackId="a" fill="#d4af37" name="Neutral" />
                                <Bar dataKey="negative" stackId="a" fill="#ef4444" name="Negative" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </GlassCard>
                </motion.div>
            </motion.div>
        </div>
    );
}
