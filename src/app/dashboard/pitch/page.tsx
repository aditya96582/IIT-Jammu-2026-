'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import {
    Sparkles,
    Presentation,
    FileText,
    Target,
    Users,
    TrendingUp,
    DollarSign,
    Calendar,
    Download,
    Copy,
    RefreshCw,
    CheckCircle2,
    Rocket,
    Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PitchSection {
    id: string;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    content: string;
}

// Mock generated pitch content
const generatedPitch: PitchSection[] = [
    {
        id: 'problem',
        title: 'Problem',
        icon: Target,
        content: 'Early-stage founders struggle with fragmented tools for task management, team collaboration, and investor readiness. This leads to inefficiencies, lost focus, and poor execution that derails promising startups before they can scale.',
    },
    {
        id: 'solution',
        title: 'Solution',
        icon: Rocket,
        content: 'StartupOps is a unified digital workspace that combines task management, lead pipeline tracking, feedback validation, and AI-powered insights—all in one platform designed specifically for the founder journey.',
    },
    {
        id: 'market',
        title: 'Market Size',
        icon: TrendingUp,
        content: 'TAM: ₹15,000 Cr (Global startup management software)\nSAM: ₹3,000 Cr (Early-stage founder tools in Asia)\nSOM: ₹150 Cr (India-focused SaaS for seed-stage startups)',
    },
    {
        id: 'traction',
        title: 'Traction',
        icon: CheckCircle2,
        content: '• 500+ founders on the waitlist\n• 85% task completion rate among beta users\n• 28% lead conversion rate for investor pipeline\n• 87% positive feedback sentiment from user testing',
    },
    {
        id: 'business',
        title: 'Business Model',
        icon: DollarSign,
        content: 'Freemium SaaS with tiered pricing:\n• Starter (Free): 1 workspace, basic features\n• Pro (₹2,499/mo): Unlimited workspaces, AI insights\n• Enterprise (Custom): SSO, dedicated support, white-label',
    },
    {
        id: 'team',
        title: 'Team',
        icon: Users,
        content: 'Founded by repeat entrepreneurs with combined 15+ years in SaaS and startup operations. Advisory board includes partners from Y Combinator and Sequoia India.',
    },
    {
        id: 'ask',
        title: 'The Ask',
        icon: Target,
        content: 'Raising ₹5 Cr Seed Round at ₹25 Cr pre-money valuation\n\nUse of Funds:\n• 60% Product & Engineering\n• 25% Go-to-Market\n• 15% Operations',
    },
    {
        id: 'timeline',
        title: 'Roadmap',
        icon: Calendar,
        content: 'Q1 2026: Public beta launch, 1,000 users\nQ2 2026: Series A readiness, 5,000 users\nQ3 2026: International expansion\nQ4 2026: Enterprise tier, 20,000 users',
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

function PitchSectionCard({ section, index }: { section: PitchSection; index: number }) {
    const [copied, setCopied] = useState(false);
    const Icon = section.icon;

    const handleCopy = () => {
        navigator.clipboard.writeText(section.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.01 }}
            className="bg-cream-50 border border-gold-200 rounded-xl p-6 hover:shadow-lg hover:border-gold-400 transition-all"
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600">
                        <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">{section.title}</h3>
                </div>
                <button
                    onClick={handleCopy}
                    className="p-2 hover:bg-cream-200 rounded-lg transition-colors"
                >
                    {copied ? (
                        <CheckCircle2 className="w-4 h-4 text-indian-green-500" />
                    ) : (
                        <Copy className="w-4 h-4 text-gray-400" />
                    )}
                </button>
            </div>
            <p className="text-gray-700 whitespace-pre-line leading-relaxed">{section.content}</p>
        </motion.div>
    );
}

export default function PitchGeneratorPage() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [hasGenerated, setHasGenerated] = useState(true);

    const handleGenerate = async () => {
        setIsGenerating(true);
        // Simulate API call to Gemini
        await new Promise((resolve) => setTimeout(resolve, 3000));
        setIsGenerating(false);
        setHasGenerated(true);
    };

    const handleExport = () => {
        // In production, this would generate a PDF/PPTX
        const pitchText = generatedPitch
            .map((section) => `## ${section.title}\n\n${section.content}`)
            .join('\n\n---\n\n');

        const blob = new Blob([pitchText], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'startup-pitch.md';
        a.click();
    };

    return (
        <div className="min-h-screen">
            <TopBar
                title="Investor Pitch Generator"
                subtitle="AI-powered pitch deck content based on your startup data"
                actionButton={{
                    label: 'Export Pitch',
                    onClick: handleExport,
                    icon: <Download className="w-5 h-5" />,
                }}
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
                        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-saffron-500/5 to-indian-blue-500/5" />
                        <div className="relative flex flex-col md:flex-row items-center gap-6">
                            <div className="p-5 rounded-2xl bg-gradient-to-r from-gold-500 to-saffron-500 shadow-xl shadow-gold-500/30">
                                <Presentation className="w-12 h-12 text-white" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                    Auto-Generate Your Investor Pitch
                                </h2>
                                <p className="text-gray-600 max-w-2xl mb-4">
                                    Gemini AI analyzes your workspace data—tasks, milestones, leads, and traction—to
                                    create a compelling pitch outline that highlights your startup&apos;s strengths.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    <span className="px-3 py-1 bg-gold-100 text-gold-700 rounded-full text-sm font-medium flex items-center gap-1">
                                        <FileText className="w-4 h-4" />
                                        8 Sections
                                    </span>
                                    <span className="px-3 py-1 bg-saffron-100 text-saffron-700 rounded-full text-sm font-medium flex items-center gap-1">
                                        <Sparkles className="w-4 h-4" />
                                        AI-Optimized
                                    </span>
                                    <span className="px-3 py-1 bg-green-100 text-indian-green-700 rounded-full text-sm font-medium flex items-center gap-1">
                                        <CheckCircle2 className="w-4 h-4" />
                                        Investor Ready
                                    </span>
                                </div>
                            </div>
                            <AnimatedButton
                                onClick={handleGenerate}
                                isLoading={isGenerating}
                                icon={isGenerating ? undefined : <RefreshCw className="w-5 h-5" />}
                                className="shrink-0"
                            >
                                {isGenerating ? 'Generating...' : 'Regenerate Pitch'}
                            </AnimatedButton>
                        </div>
                    </GlassCard>
                </motion.div>

                {/* Loading State */}
                <AnimatePresence>
                    {isGenerating && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex flex-col items-center justify-center py-20"
                        >
                            <div className="relative">
                                <div className="w-20 h-20 rounded-full border-4 border-gold-200 border-t-gold-500 animate-spin" />
                                <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-gold-500" />
                            </div>
                            <p className="mt-6 text-lg font-medium text-gray-700">Analyzing your startup data...</p>
                            <p className="text-gray-500">Generating investor-ready pitch content</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Generated Pitch Sections */}
                {!isGenerating && hasGenerated && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {generatedPitch.map((section, index) => (
                            <PitchSectionCard key={section.id} section={section} index={index} />
                        ))}
                    </div>
                )}

                {/* Tips Section */}
                <motion.div variants={itemVariants}>
                    <GlassCard>
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">💡 Pitch Tips</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                'Keep each slide focused on one key message',
                                'Use data and metrics to back up claims',
                                'Tell a compelling story about the problem',
                                'Highlight what makes your team uniquely qualified',
                                'Be specific about your ask and use of funds',
                                'Practice your delivery—investors invest in founders',
                            ].map((tip, index) => (
                                <div key={index} className="flex items-start gap-2 p-3 bg-cream-100 rounded-lg">
                                    <CheckCircle2 className="w-4 h-4 text-indian-green-500 mt-0.5 shrink-0" />
                                    <span className="text-sm text-gray-700">{tip}</span>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                </motion.div>
            </motion.div>
        </div>
    );
}
