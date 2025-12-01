'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Shield, Eye, Sparkles } from 'lucide-react';

interface WelcomeStepProps {
    onNext: () => void;
    onSkip: () => void;
}

export function WelcomeStep({ onNext, onSkip }: WelcomeStepProps) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-2xl mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-8 relative"
            >
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-cyan-500/20 mx-auto mb-6 rotate-3">
                    <Sparkles className="w-12 h-12 text-white" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Fair Hiring</span>
                </h1>
                <p className="text-lg text-slate-400 max-w-lg mx-auto leading-relaxed">
                    Companies see your <span className="text-white font-semibold">SKILLS</span> only. No name, college, or gender bias. Get hired for what you know.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-12">
                {[
                    { icon: Shield, title: "100% Bias Free", desc: "Your identity is hidden until you're shortlisted." },
                    { icon: Eye, title: "Skill Focused", desc: "Resumes are converted to highlight your abilities." },
                    { icon: Sparkles, title: "Fair Chance", desc: "Equal opportunity for every candidate." }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + (i * 0.1) }}
                        className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors"
                    >
                        <item.icon className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                        <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                        <p className="text-xs text-slate-400">{item.desc}</p>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col gap-4 w-full max-w-xs"
            >
                <button
                    onClick={onNext}
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
                >
                    Create My Profile <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                    onClick={onSkip}
                    className="text-slate-500 hover:text-white text-sm font-medium transition-colors"
                >
                    Skip Tour
                </button>
            </motion.div>
        </div>
    );
}
