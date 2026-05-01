'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import {
    Plus,
    Filter,
    Users,
    Briefcase,
    UserPlus,
    MoreHorizontal,
    Phone,
    Mail,
    Linkedin,
    Star,
    TrendingUp,
    X,
    Sparkles,
    DollarSign,
    Calendar,
    ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type LeadType = 'investor' | 'sales' | 'talent';

interface Lead {
    id: string;
    type: LeadType;
    name: string;
    company?: string;
    email?: string;
    stage: string;
    score: number;
    value?: string;
    lastContact?: string;
    avatar?: string;
    tags: string[];
}

const mockLeads: Lead[] = [
    { id: '1', type: 'investor', name: 'Rahul Sharma', company: 'Sequoia Capital', email: 'rahul@sequoia.com', stage: 'prospecting', score: 85, value: '₹5Cr', tags: ['Series A', 'Tech'], lastContact: '2 days ago' },
    { id: '2', type: 'investor', name: 'Priya Menon', company: 'Accel Partners', email: 'priya@accel.com', stage: 'engagement', score: 72, value: '₹3Cr', tags: ['Seed', 'SaaS'], lastContact: '1 week ago' },
    { id: '3', type: 'investor', name: 'Vikram Patel', company: 'Matrix Partners', email: 'vikram@matrix.com', stage: 'diligence', score: 91, value: '₹8Cr', tags: ['Series A', 'AI'], lastContact: '3 days ago' },
    { id: '4', type: 'sales', name: 'TechCorp India', company: 'Enterprise', email: 'sales@techcorp.in', stage: 'prospecting', score: 65, value: '₹12L/yr', tags: ['Enterprise', 'Tech'], lastContact: '5 days ago' },
    { id: '5', type: 'sales', name: 'StartupHub', company: 'SMB', email: 'info@startuphub.io', stage: 'negotiation', score: 88, value: '₹5L/yr', tags: ['SMB', 'Startup'], lastContact: 'Yesterday' },
    { id: '6', type: 'talent', name: 'Ankit Kumar', company: 'Senior Engineer', email: 'ankit@gmail.com', stage: 'engagement', score: 78, tags: ['React', 'Node.js', '5yr exp'], lastContact: '4 days ago' },
    { id: '7', type: 'talent', name: 'Neha Singh', company: 'Product Manager', email: 'neha@outlook.com', stage: 'closed_won', score: 95, tags: ['PM', 'B2B', '4yr exp'], lastContact: 'Hired' },
];

const stages = [
    { id: 'prospecting', title: 'Prospecting', color: 'bg-gray-400' },
    { id: 'engagement', title: 'Engagement', color: 'bg-gold-500' },
    { id: 'diligence', title: 'Diligence', color: 'bg-saffron-500' },
    { id: 'negotiation', title: 'Negotiation', color: 'bg-indian-blue-500' },
    { id: 'closed_won', title: 'Closed Won', color: 'bg-indian-green-500' },
    { id: 'closed_lost', title: 'Closed Lost', color: 'bg-red-500' },
];

const leadTypes: { id: LeadType; label: string; icon: React.ComponentType<{ className?: string }>; color: string }[] = [
    { id: 'investor', label: 'Investors', icon: DollarSign, color: 'text-gold-500' },
    { id: 'sales', label: 'Sales', icon: Briefcase, color: 'text-indian-green-500' },
    { id: 'talent', label: 'Talent', icon: UserPlus, color: 'text-indian-blue-500' },
];

function LeadCard({ lead }: { lead: Lead }) {
    const scoreColor = lead.score >= 80 ? 'text-indian-green-500' : lead.score >= 60 ? 'text-gold-500' : 'text-gray-500';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -2, boxShadow: '0 10px 30px rgba(212, 175, 55, 0.1)' }}
            className="bg-cream-50 rounded-xl p-4 border border-gold-200 cursor-pointer"
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 flex items-center justify-center text-white font-semibold text-sm">
                        {lead.name.charAt(0)}
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-800 text-sm">{lead.name}</h3>
                        {lead.company && (
                            <p className="text-xs text-gray-500">{lead.company}</p>
                        )}
                    </div>
                </div>
                <div className={cn('flex items-center gap-1 px-2 py-1 rounded-full bg-cream-100', scoreColor)}>
                    <Star className="w-3 h-3" />
                    <span className="text-xs font-semibold">{lead.score}</span>
                </div>
            </div>

            {lead.value && (
                <div className="flex items-center gap-2 mb-3 px-3 py-1.5 bg-gold-50 rounded-lg">
                    <TrendingUp className="w-4 h-4 text-gold-600" />
                    <span className="text-sm font-semibold text-gold-700">{lead.value}</span>
                </div>
            )}

            <div className="flex flex-wrap gap-1 mb-3">
                {lead.tags.slice(0, 3).map((tag, index) => (
                    <span
                        key={index}
                        className="px-2 py-0.5 bg-cream-200 text-gray-600 text-xs rounded-full"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gold-100">
                <span className="text-xs text-gray-400">{lead.lastContact}</span>
                <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-cream-200 rounded-lg transition-colors">
                        <Phone className="w-3.5 h-3.5 text-gray-500" />
                    </button>
                    <button className="p-1.5 hover:bg-cream-200 rounded-lg transition-colors">
                        <Mail className="w-3.5 h-3.5 text-gray-500" />
                    </button>
                    <button className="p-1.5 hover:bg-cream-200 rounded-lg transition-colors">
                        <Linkedin className="w-3.5 h-3.5 text-gray-500" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

function StageColumn({
    stage,
    leads
}: {
    stage: typeof stages[0];
    leads: Lead[];
}) {
    const totalValue = leads.reduce((acc, lead) => {
        if (lead.value) {
            const numValue = parseFloat(lead.value.replace(/[₹,L/yrCr]/g, ''));
            return acc + numValue;
        }
        return acc;
    }, 0);

    return (
        <div className="flex-shrink-0 w-72 bg-cream-100/50 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <span className={cn('w-3 h-3 rounded-full', stage.color)} />
                    <h2 className="font-semibold text-gray-800">{stage.title}</h2>
                    <span className="px-2 py-0.5 bg-cream-200 rounded-full text-xs text-gray-600">
                        {leads.length}
                    </span>
                </div>
                <button className="p-1 hover:bg-cream-200 rounded-lg transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-gray-500" />
                </button>
            </div>

            <AnimatePresence>
                <div className="space-y-3">
                    {leads.map((lead) => (
                        <LeadCard key={lead.id} lead={lead} />
                    ))}
                </div>
            </AnimatePresence>

            {leads.length === 0 && (
                <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                    <Users className="w-8 h-8 mb-2" />
                    <p className="text-sm">No leads in this stage</p>
                </div>
            )}
        </div>
    );
}

function AddLeadModal({
    isOpen,
    onClose,
    onAdd,
}: {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (lead: Partial<Lead>) => void;
}) {
    const [leadType, setLeadType] = useState<LeadType>('investor');
    const [name, setName] = useState('');
    const [company, setCompany] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd({
            type: leadType,
            name,
            company,
            email,
            stage: 'prospecting',
            score: 50,
            tags: [],
        });
        setName('');
        setCompany('');
        setEmail('');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-cream-50 rounded-2xl p-6 w-full max-w-md shadow-2xl border border-gold-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Add New Lead</h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-cream-200 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Lead Type Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Lead Type
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {leadTypes.map((type) => (
                                        <button
                                            key={type.id}
                                            type="button"
                                            onClick={() => setLeadType(type.id)}
                                            className={cn(
                                                'p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-1',
                                                leadType === type.id
                                                    ? 'border-gold-500 bg-gold-50'
                                                    : 'border-gold-200 hover:border-gold-300'
                                            )}
                                        >
                                            <type.icon className={cn('w-5 h-5', type.color)} />
                                            <span className="text-xs font-medium">{type.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-3 bg-cream-100 border border-gold-200 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                                    placeholder={leadType === 'talent' ? 'Full name' : 'Contact name'}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    {leadType === 'talent' ? 'Role / Skills' : 'Company'}
                                </label>
                                <input
                                    type="text"
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                    className="w-full px-4 py-3 bg-cream-100 border border-gold-200 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                                    placeholder={leadType === 'talent' ? 'e.g., Senior Engineer' : 'e.g., Sequoia Capital'}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 bg-cream-100 border border-gold-200 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                                    placeholder="email@example.com"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 py-3 bg-cream-200 text-gray-700 rounded-xl font-medium hover:bg-cream-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <AnimatedButton type="submit" className="flex-1">
                                    <Sparkles className="w-4 h-4" />
                                    Add & Score
                                </AnimatedButton>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default function LeadsPage() {
    const [leads, setLeads] = useState<Lead[]>(mockLeads);
    const [activeFilter, setActiveFilter] = useState<LeadType | 'all'>('all');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filteredLeads = activeFilter === 'all'
        ? leads
        : leads.filter((l) => l.type === activeFilter);

    const handleAddLead = (leadData: Partial<Lead>) => {
        const newLead: Lead = {
            id: Date.now().toString(),
            type: leadData.type || 'investor',
            name: leadData.name || '',
            company: leadData.company,
            email: leadData.email,
            stage: 'prospecting',
            score: Math.floor(Math.random() * 40) + 50, // Random score 50-90
            tags: [],
            lastContact: 'Just now',
        };
        setLeads((prev) => [...prev, newLead]);
    };

    // Calculate pipeline stats
    const totalPipeline = leads.filter((l) => l.type === 'investor')
        .reduce((acc, lead) => {
            if (lead.value) {
                const match = lead.value.match(/₹(\d+)/);
                if (match) return acc + parseInt(match[1]);
            }
            return acc;
        }, 0);

    return (
        <div className="min-h-screen">
            <TopBar
                title="Lead Pipeline"
                subtitle={`${leads.length} total leads • ₹${totalPipeline}Cr+ in pipeline`}
                actionButton={{
                    label: 'Add Lead',
                    onClick: () => setIsModalOpen(true),
                }}
            />

            <div className="p-6 space-y-6">
                {/* Filters */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 p-1 bg-cream-100 rounded-xl">
                        <button
                            onClick={() => setActiveFilter('all')}
                            className={cn(
                                'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                                activeFilter === 'all'
                                    ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg'
                                    : 'text-gray-600 hover:bg-cream-200'
                            )}
                        >
                            All Leads
                        </button>
                        {leadTypes.map((type) => (
                            <button
                                key={type.id}
                                onClick={() => setActiveFilter(type.id)}
                                className={cn(
                                    'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                                    activeFilter === type.id
                                        ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg'
                                        : 'text-gray-600 hover:bg-cream-200'
                                )}
                            >
                                <type.icon className="w-4 h-4" />
                                {type.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Pipeline Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: 'Total Leads', value: filteredLeads.length, icon: Users, color: 'bg-gold-500' },
                        { label: 'Avg. Score', value: Math.round(filteredLeads.reduce((a, l) => a + l.score, 0) / filteredLeads.length || 0), icon: Star, color: 'bg-saffron-500' },
                        { label: 'In Diligence', value: filteredLeads.filter((l) => l.stage === 'diligence').length, icon: Briefcase, color: 'bg-indian-blue-500' },
                        { label: 'Won', value: filteredLeads.filter((l) => l.stage === 'closed_won').length, icon: TrendingUp, color: 'bg-indian-green-500' },
                    ].map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-cream-50 border border-gold-200 rounded-xl p-4 flex items-center gap-4"
                        >
                            <div className={cn('p-3 rounded-xl', stat.color)}>
                                <stat.icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                                <p className="text-sm text-gray-500">{stat.label}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Pipeline Columns */}
                <div className="flex gap-6 overflow-x-auto pb-4">
                    {stages.slice(0, 5).map((stage) => (
                        <StageColumn
                            key={stage.id}
                            stage={stage}
                            leads={filteredLeads.filter((l) => l.stage === stage.id)}
                        />
                    ))}
                </div>
            </div>

            <AddLeadModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddLead}
            />
        </div>
    );
}
