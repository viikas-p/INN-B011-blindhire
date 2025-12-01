'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Volume2, VolumeX, SkipForward } from 'lucide-react';
import { useState, useEffect } from 'react';

interface WelcomeStepProps {
    onNext: () => void;
    onSkip: () => void;
}

export function WelcomeStep({ onNext, onSkip }: WelcomeStepProps) {
    const [muted, setMuted] = useState(true);
    const [count, setCount] = useState(0);

    // Simulated counter animation
    useEffect(() => {
        const interval = setInterval(() => {
            setCount(prev => (prev < 1000 ? prev + 10 : 1000));
        }, 20);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-5xl mx-auto"
        >
            <div className="relative bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                {/* Skip Button */}
                <button
                    onClick={onSkip}
                    className="absolute top-6 right-6 z-20 text-slate-400 hover:text-white text-sm font-medium flex items-center gap-1 transition-colors"
                >
                    Skip Tutorial <SkipForward className="w-4 h-4" />
                </button>

                <div className="grid lg:grid-cols-2 gap-0">
                    {/* Left: Video/Animation Area */}
                    <div className="relative h-[400px] lg:h-[600px] bg-black/40 flex items-center justify-center p-8 border-r border-white/5">
                        {/* Placeholder for Video - Using a simulated animation for now */}
                        <div className="relative w-full aspect-video bg-neutral-800 rounded-2xl border border-white/10 overflow-hidden shadow-2xl group">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center space-y-4">
                                    <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto animate-pulse">
                                        <div className="w-8 h-8 bg-blue-500 rounded-full" />
                                    </div>
                                    <p className="text-slate-400 text-sm font-medium">AI Removing Bias...</p>
                                </div>
                            </div>

                            {/* Simulated UI Elements floating */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-4 left-4 w-32 h-8 bg-white/5 rounded-md border border-white/5"
                            />
                            <motion.div
                                animate={{ y: [0, 15, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-8 right-8 w-48 h-24 bg-white/5 rounded-xl border border-white/5 backdrop-blur-sm"
                            />

                            {/* Sound Toggle */}
                            <button
                                onClick={() => setMuted(!muted)}
                                className="absolute bottom-4 right-4 p-2 bg-black/50 rounded-full text-white/70 hover:text-white transition-colors"
                            >
                                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h1 className="text-4xl lg:text-5xl font-black text-white mb-2 tracking-tight">
                                Welcome to <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                                    Fair Hiring
                                </span>
                            </h1>
                            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                                AI instantly removes names, gender, and colleges from resumes.
                                You see skills only until you shortlist. Hire better, faster.
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-4 mb-10">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="text-2xl font-bold text-cyan-400 mb-1">70%</div>
                                    <div className="text-xs text-slate-400 font-medium">Less Bias</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="text-2xl font-bold text-purple-400 mb-1">3x</div>
                                    <div className="text-xs text-slate-400 font-medium">Faster</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="text-2xl font-bold text-white mb-1">{count}+</div>
                                    <div className="text-xs text-slate-400 font-medium">Resumes</div>
                                </div>
                            </div>

                            <button
                                onClick={onNext}
                                className="w-full group relative flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98]"
                            >
                                Let's Get Started
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>

                            <button
                                onClick={onSkip}
                                className="mt-4 w-full text-sm text-slate-500 hover:text-slate-300 transition-colors"
                            >
                                Watch Demo Again
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
