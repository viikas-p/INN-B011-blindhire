'use client';

import { CheckCircle2, ArrowRight, Clock, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';

export function RightPanel() {
    return (
        <div className="hidden xl:flex flex-col w-80 bg-neutral-900/30 backdrop-blur-xl border-l border-white/5 h-screen fixed right-0 top-0 z-40 p-6 overflow-y-auto">
            {/* Onboarding Progress */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-white">Onboarding</h3>
                    <span className="text-xs text-green-400 font-medium bg-green-500/10 px-2 py-0.5 rounded-full">Complete</span>
                </div>

                <div className="space-y-3">
                    {[
                        { label: 'Welcome & Intro', done: true },
                        { label: 'Company Profile', done: true },
                        { label: 'First Job Post', done: true },
                        { label: 'Dashboard Tour', done: true },
                        { label: 'Invite Team', done: false },
                    ].map((step, i) => (
                        <div key={i} className="flex items-center gap-3 group">
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${step.done ? 'bg-green-500/20 text-green-500' : 'bg-white/5 text-slate-500 border border-white/10'}`}>
                                {step.done && <CheckCircle2 className="w-3 h-3" />}
                            </div>
                            <span className={`text-sm ${step.done ? 'text-slate-400 line-through decoration-slate-600' : 'text-slate-300'}`}>
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mt-4 p-3 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/20">
                    <p className="text-xs text-cyan-200 mb-2">🚀 You're ready to hire!</p>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-500 w-4/5" />
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div>
                <h3 className="text-sm font-semibold text-white mb-4">Quick Stats</h3>
                <div className="grid gap-3">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                                <Users className="w-4 h-4" />
                            </div>
                            <span className="text-sm text-slate-400">Applicants</span>
                        </div>
                        <div className="flex items-end justify-between">
                            <span className="text-2xl font-bold text-white">47</span>
                            <span className="text-xs text-green-400 flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" /> +12
                            </span>
                        </div>
                    </div>

                    <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                                <Clock className="w-4 h-4" />
                            </div>
                            <span className="text-sm text-slate-400">Time to Hire</span>
                        </div>
                        <div className="flex items-end justify-between">
                            <span className="text-2xl font-bold text-white">12d</span>
                            <span className="text-xs text-slate-500">Avg</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Upgrade Nudge */}
            <div className="mt-auto pt-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-900 border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-purple-500/20 transition-colors" />
                    <h4 className="text-white font-semibold mb-1 relative z-10">Upgrade to Pro</h4>
                    <p className="text-xs text-slate-400 mb-3 relative z-10">Unlock advanced analytics and unlimited job posts.</p>
                    <button className="w-full py-2 bg-white text-slate-900 text-xs font-bold rounded-lg hover:bg-slate-100 transition-colors relative z-10">
                        View Plans
                    </button>
                </div>
            </div>
        </div>
    );
}
