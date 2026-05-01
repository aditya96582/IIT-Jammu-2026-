'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { Rocket, Sparkles, Users, BarChart3, Target, ArrowRight, Play, Star, Crown, Zap, TrendingUp } from 'lucide-react';
import { useRef } from 'react';

const features = [
  { icon: Target, title: 'Task Management', description: 'Kanban-style boards with drag-and-drop, priority levels, and milestone linking.', color: 'from-gold-500 to-gold-600' },
  { icon: Users, title: 'Lead Pipeline', description: 'Track investors, sales prospects, and talent in one unified polymorphic system.', color: 'from-saffron-500 to-saffron-600' },
  { icon: Sparkles, title: 'AI Insights', description: 'Powered by Gemini AI to suggest tasks, score leads, and generate investor pitches.', color: 'from-indianGreen-500 to-indianGreen-600' },
  { icon: BarChart3, title: 'Real-time Analytics', description: 'KPI dashboards, task velocity trends, and investor-ready reporting.', color: 'from-indianBlue-500 to-indianBlue-600' },
];

const testimonials = [
  { name: 'Priya M.', role: 'Founder, TechFlow', quote: 'StartupOps replaced 5 tools for us. Our execution speed doubled.', rating: 5 },
  { name: 'Rahul K.', role: 'CEO, DataSync', quote: 'The AI insights are game-changing. Raised our seed round in record time.', rating: 5 },
  { name: 'Ankit S.', role: 'Co-founder, BuildFast', quote: 'Finally, a tool built for how founders actually work.', rating: 5 },
];

const stats = [
  { value: '500+', label: 'Founders', icon: Users },
  { value: '85%', label: 'Task Completion', icon: TrendingUp },
  { value: '₹50Cr+', label: 'Raised by Users', icon: Zap },
  { value: '4.9★', label: 'Rating', icon: Star },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <div className="min-h-screen bg-cream-50 relative overflow-hidden">
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-20 w-80 h-80 bg-gold-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-40 right-20 w-96 h-96 bg-saffron-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15"
      />

      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 bg-cream-50/90 backdrop-blur-xl border-b border-gold-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <motion.div whileHover={{ rotate: 360, scale: 1.1 }} transition={{ duration: 0.6 }} className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center shadow-lg">
              <Rocket className="w-5 h-5 text-cream-50" />
            </motion.div>
            <span className="text-xl font-bold bg-gradient-to-r from-gold-500 to-gold-700 bg-clip-text text-transparent">StartupOps</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <motion.a whileHover={{ y: -2 }} href="#features" className="text-gray-700 hover:text-gold-600 transition">Features</motion.a>
            <motion.a whileHover={{ y: -2 }} href="#testimonials" className="text-gray-700 hover:text-gold-600 transition">Testimonials</motion.a>
            <motion.a whileHover={{ y: -2 }} href="#pricing" className="text-gray-700 hover:text-gold-600 transition">Pricing</motion.a>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/auth/signin" className="text-gray-700 hover:text-gold-600 font-medium transition">Sign In</Link>
            <Link href="/auth/signin">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 text-cream-50 rounded-xl font-semibold flex items-center gap-2 shadow-lg">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.nav>

      <section ref={heroRef} className="relative px-6 py-16 md:py-24">
        <motion.div style={{ y, opacity }} className="max-w-5xl mx-auto text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gold-100 to-cream-200 rounded-full text-gold-700 text-sm font-semibold mb-6 border border-gold-200">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
              <Sparkles className="w-4 h-4" />
            </motion.div>
            AI-Powered Startup Management
          </motion.div>

          <motion.h1 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4 leading-tight">
            Your Startup&apos;s<br />
            <span className="bg-gradient-to-r from-gold-500 via-saffron-500 to-gold-600 bg-clip-text text-transparent">Operating System</span>
          </motion.h1>

          <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            The unified platform for early-stage founders to manage execution, validate ideas, track leads, and gain AI-powered insights to scale efficiently.
          </motion.p>

          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/auth/signin">
              <motion.button whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-cream-50 rounded-2xl font-bold text-lg flex items-center gap-3 shadow-xl relative overflow-hidden">
                <Rocket className="w-5 h-5" />
                Start Free Today
              </motion.button>
            </Link>
            <motion.button whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-3 px-8 py-4 bg-cream-100 hover:bg-cream-200 rounded-2xl font-semibold text-lg transition">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-saffron-500 flex items-center justify-center">
                <Play className="w-4 h-4 text-cream-50 ml-0.5" />
              </div>
              Watch Demo
            </motion.button>
          </motion.div>

          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05, y: -5 }} className="bg-cream-50 border border-gold-200 rounded-2xl p-6 shadow-lg">
                <stat.icon className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                <p className="text-3xl font-bold bg-gradient-to-r from-gold-500 to-gold-700 bg-clip-text text-transparent mb-1">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section id="features" className="relative px-6 py-16 bg-gradient-to-b from-cream-50 to-cream-100">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
              Everything You Need to <span className="bg-gradient-to-r from-gold-500 to-saffron-500 bg-clip-text text-transparent">Execute & Scale</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">From task management to investor pitch generation, all in one place.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} whileHover={{ y: -8 }} className="bg-cream-50 border border-gold-200 rounded-3xl p-6 shadow-lg hover:shadow-xl hover:border-gold-400 transition-all">
                <motion.div whileHover={{ rotate: 360, scale: 1.1 }} transition={{ duration: 0.6 }} className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${feature.color} mb-4 shadow-lg`}>
                  <feature.icon className="w-6 h-6 text-cream-50" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="relative px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
              Loved by <span className="bg-gradient-to-r from-gold-500 to-saffron-500 bg-clip-text text-transparent">Founders</span>
            </h2>
            <p className="text-lg text-gray-600">See what our early adopters are saying</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }} whileHover={{ y: -8 }} className="bg-cream-50 border border-gold-200 rounded-3xl p-6 shadow-lg hover:shadow-xl hover:border-gold-400 transition-all">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500 to-saffron-500 flex items-center justify-center text-cream-50 font-bold text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">{t.name}</p>
                    <p className="text-sm text-gray-600">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} whileHover={{ scale: 1.02 }} className="bg-gradient-to-br from-gold-500 via-saffron-500 to-gold-600 rounded-3xl p-12 text-center overflow-hidden shadow-2xl relative">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="relative z-10">
              <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.6 }} className="inline-flex p-5 rounded-3xl bg-cream-50/20 backdrop-blur-sm mb-6">
                <Rocket className="w-10 h-10 text-cream-50" />
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-bold text-cream-50 mb-4">Ready to Build Your Startup?</h2>
              <p className="text-lg text-cream-100 mb-8 max-w-xl mx-auto">Join 500+ founders who are scaling their startups with StartupOps. Start free, upgrade when you&apos;re ready.</p>
              <Link href="/auth/signin">
                <motion.button whileHover={{ scale: 1.1, y: -3 }} whileTap={{ scale: 0.95 }} className="px-10 py-4 bg-cream-50 text-gold-600 rounded-2xl font-bold text-lg flex items-center gap-3 mx-auto shadow-2xl">
                  <Crown className="w-5 h-5" />
                  Get Started for Free
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="relative px-6 py-10 border-t border-gold-200 bg-gradient-to-b from-cream-50 to-cream-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
              <Rocket className="w-4 h-4 text-cream-50" />
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-gold-500 to-gold-700 bg-clip-text text-transparent">StartupOps</span>
          </Link>

          <div className="flex items-center gap-6 text-sm font-medium">
            <motion.a whileHover={{ y: -2 }} href="#" className="text-gray-600 hover:text-gold-600 transition">Privacy</motion.a>
            <motion.a whileHover={{ y: -2 }} href="#" className="text-gray-600 hover:text-gold-600 transition">Terms</motion.a>
            <motion.a whileHover={{ y: -2 }} href="#" className="text-gray-600 hover:text-gold-600 transition">Contact</motion.a>
          </div>

          <p className="text-sm text-gray-600">© 2026 StartupOps. Built with ❤️ in India.</p>
        </div>
      </footer>
    </div>
  );
}
