'use client';

import { FileText, Check, ArrowRight } from 'lucide-react';

interface ReviewStepProps {
    data: any;
    onNext: () => void;
}

export function ReviewStep({ data, onNext }: ReviewStepProps) {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Review your Blind Resume</h2>
                <p className="text-slate-400">This is what companies will see. Your identity is protected.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Blind Resume Preview */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-[500px] overflow-y-auto custom-scrollbar">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                        <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                            <h3 className="text-white font-semibold">Blind Resume</h3>
                            <p className="text-xs text-slate-500">Generated from your upload</p>
                        </div>
                        <div className="ml-auto px-2 py-1 bg-green-500/10 text-green-400 text-xs font-bold rounded uppercase">
                            Live Preview
                        </div>
                    </div>

                    <div className="prose prose-invert prose-sm max-w-none">
                        <div className="animate-pulse space-y-4">
                            <div className="h-4 bg-white/10 rounded w-3/4"></div>
                            <div className="h-4 bg-white/10 rounded w-1/2"></div>
                            <div className="h-32 bg-white/5 rounded"></div>
                            <div className="h-4 bg-white/10 rounded w-5/6"></div>
                            <div className="h-4 bg-white/10 rounded w-2/3"></div>
                        </div>
                        {/* In real app, render markdown here */}
                        <p className="text-slate-300 mt-4">
                            [REDACTED NAME] <br />
                            [REDACTED CONTACT] <br /><br />
                            <strong>Summary</strong><br />
                            Experienced Software Engineer with 3+ years of expertise in full-stack development...
                        </p>
                    </div>
                </div>

                {/* Extracted Skills & Info */}
                <div className="space-y-6">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-white font-semibold mb-4">Extracted Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {data.skills?.map((skill: string) => (
                                <span key={skill} className="px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full text-sm font-medium">
                                    {skill}
                                </span>
                            ))}
                            <button className="px-3 py-1 bg-white/5 text-slate-400 border border-white/10 rounded-full text-sm hover:text-white hover:bg-white/10 transition-colors">
                                + Add Skill
                            </button>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-white font-semibold mb-4">Verification Status</h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm text-slate-300">
                                <Check className="w-4 h-4 text-green-400" /> PII Removed (Name, Email, Phone)
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-300">
                                <Check className="w-4 h-4 text-green-400" /> Education Bias Removed
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-300">
                                <Check className="w-4 h-4 text-green-400" /> Gender/Age Indicators Removed
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={onNext}
                        className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        Looks Good, Continue <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
