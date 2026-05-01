'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import {
    Crown,
    Sparkles,
    CheckCircle2,
    X,
    Zap,
    Users,
    BarChart3,
    Bot,
    Shield,
    Headphones,
    CreditCard,
    Calendar,
    Award,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PricingPlan {
    id: string;
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    notIncluded?: string[];
    highlighted?: boolean;
    badge?: string;
}

const plans: PricingPlan[] = [
    {
        id: 'starter',
        name: 'Starter',
        price: 'Free',
        period: '',
        description: 'Perfect for solo founders just getting started',
        features: [
            '1 workspace',
            'Up to 50 tasks',
            'Basic lead tracking',
            'Community support',
            'Core analytics',
        ],
        notIncluded: [
            'AI insights',
            'Pitch generator',
            'Advanced analytics',
            'Priority support',
        ],
    },
    {
        id: 'pro',
        name: 'Pro',
        price: '₹2,499',
        period: '/month',
        description: 'For serious founders scaling their startup',
        features: [
            'Unlimited workspaces',
            'Unlimited tasks',
            'Full lead pipeline',
            'AI-powered insights',
            'Pitch generator',
            'Advanced analytics',
            'Team collaboration (up to 10)',
            'Priority email support',
            'Export reports',
        ],
        highlighted: true,
        badge: 'Most Popular',
    },
    {
        id: 'enterprise',
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        description: 'For funded startups with advanced needs',
        features: [
            'Everything in Pro',
            'Unlimited team members',
            'SSO & SAML',
            'Custom integrations',
            'Dedicated account manager',
            'White-label options',
            'Custom AI training',
            'SLA & uptime guarantee',
            '24/7 priority support',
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

// Razorpay integration component
function RazorpayButton({
    planId,
    amount,
    name
}: {
    planId: string;
    amount: number;
    name: string;
}) {
    const [isLoading, setIsLoading] = useState(false);

    const handlePayment = async () => {
        setIsLoading(true);

        try {
            // In production, fetch order from your backend
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_placeholder',
                amount: amount * 100, // Amount in paise
                currency: 'INR',
                name: 'StartupOps',
                description: `${name} Plan Subscription`,
                image: '/logo.png',
                handler: function (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) {
                    // Handle successful payment
                    console.log('Payment successful:', response);
                    // In production, verify payment on backend and update user subscription
                    alert('Payment successful! Your subscription is now active.');
                },
                prefill: {
                    name: '',
                    email: '',
                },
                theme: {
                    color: '#d4af37',
                },
            };

            // Load Razorpay script dynamically
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => {
                // @ts-expect-error - Razorpay is loaded dynamically
                const rzp = new window.Razorpay(options);
                rzp.open();
            };
            document.body.appendChild(script);
        } catch (error) {
            console.error('Payment error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatedButton
            onClick={handlePayment}
            isLoading={isLoading}
            className="w-full"
            icon={<CreditCard className="w-5 h-5" />}
        >
            Subscribe Now
        </AnimatedButton>
    );
}

function PricingCard({ plan, index }: { plan: PricingPlan; index: number }) {
    return (
        <motion.div
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            className={cn(
                'relative rounded-2xl border-2 transition-all duration-300',
                plan.highlighted
                    ? 'border-gold-500 bg-gradient-to-b from-gold-50 to-cream-50 shadow-xl shadow-gold-500/20'
                    : 'border-gold-200 bg-cream-50 hover:border-gold-400'
            )}
        >
            {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-gold-500 to-saffron-500 text-white text-sm font-semibold rounded-full shadow-lg">
                        {plan.badge}
                    </span>
                </div>
            )}

            <div className="p-8">
                {/* Header */}
                <div className="text-center mb-6">
                    <div className={cn(
                        'inline-flex p-3 rounded-xl mb-4',
                        plan.highlighted
                            ? 'bg-gradient-to-r from-gold-500 to-saffron-500'
                            : 'bg-gold-100'
                    )}>
                        {plan.id === 'starter' && <Zap className={cn('w-6 h-6', plan.highlighted ? 'text-white' : 'text-gold-600')} />}
                        {plan.id === 'pro' && <Crown className="w-6 h-6 text-white" />}
                        {plan.id === 'enterprise' && <Shield className={cn('w-6 h-6', plan.highlighted ? 'text-white' : 'text-gold-600')} />}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{plan.name}</h3>
                    <p className="text-gray-500 mt-1">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                    <span className="text-4xl font-bold text-gray-800">{plan.price}</span>
                    {plan.period && <span className="text-gray-500">{plan.period}</span>}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-indian-green-500 shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                        </div>
                    ))}
                    {plan.notIncluded?.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3 opacity-50">
                            <X className="w-5 h-5 text-gray-400 shrink-0" />
                            <span className="text-gray-500">{feature}</span>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                {plan.id === 'starter' && (
                    <button className="w-full py-3 bg-cream-200 text-gray-700 rounded-xl font-medium hover:bg-cream-300 transition-colors">
                        Current Plan
                    </button>
                )}
                {plan.id === 'pro' && (
                    <RazorpayButton planId={plan.id} amount={2499} name={plan.name} />
                )}
                {plan.id === 'enterprise' && (
                    <AnimatedButton variant="secondary" className="w-full">
                        Contact Sales
                    </AnimatedButton>
                )}
            </div>
        </motion.div>
    );
}

export default function SubscriptionPage() {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

    return (
        <div className="min-h-screen">
            <TopBar
                title="Subscription"
                subtitle="Choose the perfect plan for your startup journey"
            />

            <motion.div
                className="p-6 space-y-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Current Plan Banner */}
                <motion.div variants={itemVariants}>
                    <GlassCard className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-cream-200">
                                <Zap className="w-6 h-6 text-gold-600" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800">You&apos;re on the Starter plan</p>
                                <p className="text-sm text-gray-500">Upgrade to unlock AI insights, unlimited tasks, and more</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-right">
                                <p className="text-sm text-gray-500">Tasks Used</p>
                                <p className="font-semibold text-gray-800">24 / 50</p>
                            </div>
                            <div className="w-24 h-2 bg-cream-200 rounded-full overflow-hidden">
                                <div className="w-[48%] h-full bg-gradient-to-r from-gold-500 to-saffron-500 rounded-full" />
                            </div>
                        </div>
                    </GlassCard>
                </motion.div>

                {/* Billing Toggle */}
                <motion.div variants={itemVariants} className="flex justify-center">
                    <div className="inline-flex items-center gap-2 p-1 bg-cream-100 rounded-xl">
                        <button
                            onClick={() => setBillingCycle('monthly')}
                            className={cn(
                                'px-6 py-2 rounded-lg text-sm font-medium transition-all',
                                billingCycle === 'monthly'
                                    ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg'
                                    : 'text-gray-600 hover:bg-cream-200'
                            )}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBillingCycle('annual')}
                            className={cn(
                                'px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                                billingCycle === 'annual'
                                    ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg'
                                    : 'text-gray-600 hover:bg-cream-200'
                            )}
                        >
                            Annual
                            <span className="px-2 py-0.5 bg-indian-green-500 text-white text-xs rounded-full">
                                Save 20%
                            </span>
                        </button>
                    </div>
                </motion.div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <PricingCard key={plan.id} plan={plan} index={index} />
                    ))}
                </div>

                {/* Features Comparison */}
                <motion.div variants={itemVariants}>
                    <GlassCard>
                        <h2 className="text-lg font-semibold text-gray-800 mb-6">Why Upgrade to Pro?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            {[
                                { icon: Bot, title: 'AI Insights', description: 'Get personalized recommendations powered by Gemini AI' },
                                { icon: Sparkles, title: 'Pitch Generator', description: 'Create investor-ready pitch content automatically' },
                                { icon: BarChart3, title: 'Advanced Analytics', description: 'Deep dive into your startup metrics' },
                                { icon: Users, title: 'Team Collaboration', description: 'Work with up to 10 team members' },
                            ].map((feature, index) => (
                                <div key={index} className="text-center">
                                    <div className="inline-flex p-3 rounded-xl bg-gold-100 mb-3">
                                        <feature.icon className="w-6 h-6 text-gold-600" />
                                    </div>
                                    <h3 className="font-medium text-gray-800 mb-1">{feature.title}</h3>
                                    <p className="text-sm text-gray-500">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                </motion.div>

                {/* FAQ or Trust Badges */}
                <motion.div variants={itemVariants} className="text-center">
                    <p className="text-gray-500 mb-4">Trusted by 500+ founders. Secure payments via Razorpay.</p>
                    <div className="flex items-center justify-center gap-6 text-gray-400">
                        <div className="flex items-center gap-2">
                            <Shield className="w-5 h-5" />
                            <span className="text-sm">SSL Secured</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Award className="w-5 h-5" />
                            <span className="text-sm">PCI Compliant</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span className="text-sm">Cancel Anytime</span>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}
