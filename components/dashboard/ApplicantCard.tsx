'use client';

import { Sparkles, Lock, Unlock, ThumbsUp, ThumbsDown, Eye, X, Download, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

interface ApplicantCardProps {
    applicant: {
        id: string;
        skills_match: number;
        skills: string[];
        verifiedSkills?: { name: string; score: number }[];
        experience: string;
        status: string;
        revealed: boolean;
        applied_at: string;
        job_title?: string;
        blind_resume?: string;
        original_resume?: string;
    };
    onShortlist: () => void;
    onReject: () => void;
    onReveal: () => void;
}

export function ApplicantCard({ applicant, onShortlist, onReject, onReveal }: ApplicantCardProps) {
    const [showResume, setShowResume] = useState(false);

    const getBadge = (skillName: string) => {
        const verified = applicant.verifiedSkills?.find(s => s.name.toLowerCase() === skillName.toLowerCase());
        if (!verified) return null;

        if (verified.score >= 90) return { icon: '🏆', color: 'text-yellow-500', bg: 'bg-yellow-500/10', label: 'Expert' };
        if (verified.score >= 80) return { icon: '🥈', color: 'text-slate-300', bg: 'bg-slate-300/10', label: 'Advanced' };
        if (verified.score >= 70) return { icon: '🥉', color: 'text-orange-400', bg: 'bg-orange-400/10', label: 'Intermediate' };
        return null;
    };

    return (
        <>
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-cyan-500/30 transition-all relative overflow-hidden group"
            >
                {/* Match Score Badge */}
                <div className="absolute top-0 right-0 p-3">
                    <div className={cn(
                        "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold border",
                        applicant.skills_match >= 80 ? "bg-green-500/10 text-green-400 border-green-500/20" :
                            applicant.skills_match >= 50 ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" :
                                "bg-red-500/10 text-red-400 border-red-500/20"
                    )}>
                        <Sparkles className="w-3 h-3" />
                        {applicant.skills_match}% Match
                    </div>
                </div>

                <div className="mb-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center",
                            applicant.revealed ? "bg-gradient-to-br from-cyan-500 to-blue-600" : "bg-white/10"
                        )}>
                            {applicant.revealed ? (
                                <Unlock className="w-5 h-5 text-white" />
                            ) : (
                                <Lock className="w-5 h-5 text-slate-500" />
                            )}
                        </div>
                        <div>
                            <h3 className="text-white font-bold">
                                {applicant.revealed ? "Alex Johnson" : "Blind Candidate"}
                            </h3>
                            <p className="text-xs text-slate-400">
                                {applicant.experience} • Applied {new Date(applicant.applied_at).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {applicant.skills.slice(0, 5).map((skill) => {
                        const badge = getBadge(skill);
                        return (
                            <span
                                key={skill}
                                className={`px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1 ${badge
                                    ? `${badge.bg} ${badge.color} border border-white/5`
                                    : 'bg-white/5 text-slate-300'
                                    }`}
                                title={badge ? `Verified: ${badge.label}` : undefined}
                            >
                                {skill}
                                {badge && <span>{badge.icon}</span>}
                            </span>
                        );
                    })}
                    {applicant.skills.length > 5 && (
                        <span className="px-2 py-1 bg-white/5 text-slate-500 rounded-lg text-xs">
                            +{applicant.skills.length - 5}
                        </span>
                    )}
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={() => setShowResume(true)}
                        className="col-span-2 flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 text-slate-300 hover:bg-white/10 transition-all text-xs font-medium border border-white/5"
                    >
                        <Eye className="w-3 h-3" /> View Resume
                    </button>

                    {applicant.status === 'applied' ? (
                        <>
                            <button
                                onClick={onReject}
                                className="flex items-center justify-center gap-2 py-2 rounded-lg border border-white/10 text-slate-400 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all text-xs font-medium"
                            >
                                <ThumbsDown className="w-3 h-3" /> Pass
                            </button>
                            <button
                                onClick={onShortlist}
                                className="flex items-center justify-center gap-2 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-all text-xs font-medium"
                            >
                                <ThumbsUp className="w-3 h-3" /> Shortlist
                            </button>
                        </>
                    ) : applicant.status === 'shortlisted' && !applicant.revealed ? (
                        <button
                            onClick={onReveal}
                            className="col-span-2 flex items-center justify-center gap-2 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all text-xs"
                        >
                            <Unlock className="w-3 h-3" /> Reveal Identity
                        </button>
                    ) : (
                        <button className="col-span-2 flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 text-slate-400 cursor-default text-xs">
                            {applicant.status === 'rejected' ? 'Passed' : 'Profile Revealed'}
                        </button>
                    )}
                </div>
            </motion.div>

            {/* Resume Modal */}
            <AnimatePresence>
                {showResume && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-neutral-900 border border-white/10 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl"
                        >
                            <div className="flex items-center justify-between p-6 border-b border-white/10">
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-cyan-400" />
                                    {applicant.revealed ? "Candidate Resume" : "Blind Resume"}
                                </h3>
                                <button
                                    onClick={() => setShowResume(false)}
                                    className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                                {applicant.blind_resume ? (
                                    <div className="prose prose-invert max-w-none prose-headings:text-cyan-400 prose-strong:text-white prose-li:text-slate-300">
                                        <ReactMarkdown>{applicant.blind_resume}</ReactMarkdown>
                                    </div>
                                ) : (
                                    <div className="text-center py-12 text-slate-500">
                                        No resume data available.
                                    </div>
                                )}
                            </div>

                            {applicant.revealed && applicant.original_resume && (
                                <div className="p-6 border-t border-white/10 bg-white/5 flex justify-end">
                                    <a
                                        href={applicant.original_resume}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-xl font-bold hover:bg-cyan-400 transition-colors"
                                    >
                                        <Download className="w-4 h-4" /> Download Original PDF
                                    </a>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
