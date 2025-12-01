'use client';

import { Sparkles, Lock, Unlock, ThumbsUp, ThumbsDown, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ApplicantCardProps {
    applicant: {
        id: string;
        skills_match: number;
        skills: string[];
        experience: string;
        status: 'applied' | 'shortlisted' | 'rejected';
        revealed: boolean;
        applied_at: string;
    };
    onShortlist?: () => void;
    onReject?: () => void;
    onReveal?: () => void;
}

export function ApplicantCard({ applicant, onShortlist, onReject, onReveal }: ApplicantCardProps) {
    return (
        <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-cyan-500/30 transition-all relative overflow-hidden group">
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
                {applicant.skills.slice(0, 4).map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-slate-300">
                        {skill}
                    </span>
                ))}
                {applicant.skills.length > 4 && (
                    <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-slate-500">
                        +{applicant.skills.length - 4}
                    </span>
                )}
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-2">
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
        </div>
    );
}
