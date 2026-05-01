'use client';

import { signIn } from 'next-auth/react';
import { motion } from 'framer-motion';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import { useState } from 'react';
import {
    Rocket,
    TrendingUp,
    Users,
    BarChart3,
    Sparkles,
    ChevronRight,
    Zap
} from 'lucide-react';

const features = [
    { icon: Rocket, text: 'Launch your startup journey', color: 'text-saffron-500' },
    { icon: TrendingUp, text: 'Track growth metrics', color: 'text-indian-green-500' },
    { icon: Users, text: 'Manage your dream team', color: 'text-gold-500' },
    { icon: BarChart3, text: 'AI-powered insights', color: 'text-indian-blue-500' },
];

const floatingVariants = {
    animate: {
        y: [-10, 10, -10],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
        },
    },
};

export default function SignInPage() {
    const [isLoading, setIsLoading] = useState(false);

    const handleGoogleSignIn = async () => {
        setIsLoading(true);
        try {
            await signIn('google', { callbackUrl: '/dashboard' });
        } catch (error) {
            console.error('Sign in error:', error);
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-cream-50 relative overflow-hidden">
            <ParticleBackground />

            {/* Decorative gradient orbs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-gold-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-saffron-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-float" style={{ animationDelay: '-2s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indian-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

            <div className="relative z-10 min-h-screen flex">
                {/* Left Column - Branding */}
                <div className="hidden lg:flex flex-1 flex-col justify-center p-12 xl:p-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Logo */}
                        <motion.div
                            className="flex items-center gap-3 mb-8"
                            variants={floatingVariants}
                            animate="animate"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 flex items-center justify-center shadow-xl shadow-gold-500/30">
                                <Rocket className="w-8 h-8 text-white" />
                            </div>
                            <span className="text-3xl font-bold text-gradient-gold">StartupOps</span>
                        </motion.div>

                        <h1 className="heading-xl text-gray-800 mb-6">
                            Your Startup&apos;s <br />
                            <span className="text-gradient-gold">Operating System</span>
                        </h1>

                        <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
                            The unified platform for early-stage founders to manage execution,
                            validate ideas, and scale efficiently.
                        </p>

                        {/* Feature list */}
                        <div className="space-y-4">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    className="flex items-center gap-4"
                                >
                                    <div className={`w-10 h-10 rounded-xl bg-cream-100 flex items-center justify-center ${feature.color}`}>
                                        <feature.icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-gray-700 font-medium">{feature.text}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Social proof */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="mt-12 flex items-center gap-4"
                        >
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <div
                                        key={i}
                                        className="w-10 h-10 rounded-full bg-gradient-to-r from-gold-400 to-saffron-500 border-2 border-cream-50 flex items-center justify-center text-white text-sm font-semibold"
                                        style={{
                                            background: `linear-gradient(${45 + i * 30}deg, #d4af37, #ff9933)`
                                        }}
                                    >
                                        {String.fromCharCode(65 + i)}
                                    </div>
                                ))}
                            </div>
                            <p className="text-gray-600">
                                <span className="font-semibold text-gold-600">500+</span> founders trust StartupOps
                            </p>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Right Column - Auth Card */}
                <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
                        className="w-full max-w-md"
                    >
                        <GlassCard className="p-8 lg:p-10" glowEffect>
                            {/* Mobile logo */}
                            <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/30">
                                    <Rocket className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-2xl font-bold text-gradient-gold">StartupOps</span>
                            </div>

                            <div className="text-center mb-8">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-gold-100 rounded-full text-gold-700 text-sm font-medium mb-4"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    Welcome to the future
                                </motion.div>

                                <h2 className="heading-lg text-gray-800 mb-2">
                                    Get Started
                                </h2>
                                <p className="text-gray-600">
                                    Sign in to access your startup command center
                                </p>
                            </div>

                            {/* Google Sign In Button */}
                            <AnimatedButton
                                onClick={handleGoogleSignIn}
                                isLoading={isLoading}
                                variant="secondary"
                                size="lg"
                                className="w-full mb-6"
                                icon={
                                    <svg viewBox="0 0 24 24" className="w-5 h-5">
                                        <path
                                            fill="currentColor"
                                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                        />
                                        <path
                                            fill="currentColor"
                                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                        />
                                        <path
                                            fill="currentColor"
                                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                        />
                                        <path
                                            fill="currentColor"
                                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                        />
                                    </svg>
                                }
                            >
                                Continue with Google
                            </AnimatedButton>

                            {/* Divider */}
                            <div className="relative mb-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gold-200" />
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-cream-50 text-gray-500">
                                        Secure & Fast
                                    </span>
                                </div>
                            </div>

                            {/* Benefits */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                {[
                                    { icon: Zap, text: 'Instant Setup' },
                                    { icon: Users, text: 'Team Ready' },
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + index * 0.1 }}
                                        className="flex items-center gap-2 p-3 bg-cream-100 rounded-xl"
                                    >
                                        <item.icon className="w-4 h-4 text-gold-600" />
                                        <span className="text-sm font-medium text-gray-700">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Terms */}
                            <p className="text-center text-xs text-gray-500">
                                By continuing, you agree to our{' '}
                                <a href="#" className="text-gold-600 hover:underline">Terms</a>
                                {' '}and{' '}
                                <a href="#" className="text-gold-600 hover:underline">Privacy Policy</a>
                            </p>
                        </GlassCard>

                        {/* CTA below card */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-6 text-center"
                        >
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-700 font-medium transition-colors"
                            >
                                Learn how StartupOps can help you
                                <ChevronRight className="w-4 h-4" />
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
