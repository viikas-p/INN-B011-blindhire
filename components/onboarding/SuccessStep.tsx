'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Share2, UserPlus, LayoutDashboard } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

interface SuccessStepProps {
    onNext: () => void;
}

export function SuccessStep({ onNext }: SuccessStepProps) {
    useEffect(() => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl mx-auto text-center"
        >
            <div className="bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-12 shadow-2xl">
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                </div>

                <h1 className="text-4xl font-black text-white mb-4">You're All Set!</h1>
                <p className="text-xl text-slate-400 mb-8">
                    Your company profile is complete and your first job is live.
                </p>

                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8 text-left">
                    <h3 className="text-white font-semibold mb-4">Next Steps Checklist:</h3>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-3 text-slate-300">
                            <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                                <CheckCircle2 className="w-3 h-3 text-green-500" />
                            </div>
                            Company Profile Completed
                        </li>
                        <li className="flex items-center gap-3 text-slate-300">
                            <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                                <CheckCircle2 className="w-3 h-3 text-green-500" />
                            </div>
                            First Job Posted
                        </li>
                        <li className="flex items-center gap-3 text-slate-300">
                            <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center" />
                            Review First Applicants
                        </li>
                    </ul>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-medium hover:bg-white/10 transition-colors">
                        <Share2 className="w-4 h-4" /> Share Job
                    </button>
                    <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-medium hover:bg-white/10 transition-colors">
                        <UserPlus className="w-4 h-4" /> Invite Team
                    </button>
                </div>

                <button
                    onClick={onNext}
                    className="w-full mt-6 flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98]"
                >
                    Go to Dashboard <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </motion.div>
    );
}
