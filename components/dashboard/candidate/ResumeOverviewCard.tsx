'use client';

import { FileText, Download, Upload, Eye, CheckCircle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

import { useRouter } from 'next/navigation';

interface ResumeOverviewCardProps {
    profile: any;
}

export function ResumeOverviewCard({ profile }: ResumeOverviewCardProps) {
    const router = useRouter();
    const hasResume = !!profile?.resume_url;
    const hasBlindResume = !!profile?.blind_resume_markdown;

    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <FileText className="w-32 h-32 text-cyan-500" />
            </div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-1">Blind Resume Status</h3>
                        <p className="text-slate-400 text-sm">Your anonymized profile visible to recruiters</p>
                    </div>
                    {hasBlindResume ? (
                        <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-medium flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> Active
                        </span>
                    ) : (
                        <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-medium flex items-center gap-1">
                            Pending
                        </span>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-black/20 rounded-xl p-4">
                        <div className="text-2xl font-bold text-white mb-1">{profile?.skills?.length || 0}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider">Skills Extracted</div>
                    </div>
                    <div className="bg-black/20 rounded-xl p-4">
                        <div className="text-2xl font-bold text-white mb-1">{profile?.experience_level || 'N/A'}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider">Experience</div>
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => router.push('/dashboard/candidate/resume')}
                        className="flex-1 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                        <Eye className="w-4 h-4" /> View
                    </button>
                    <button
                        onClick={() => router.push('/dashboard/candidate/resume')}
                        className="flex-1 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                        <RefreshCw className="w-4 h-4" /> Update
                    </button>
                </div>
            </div>
        </div>
    );
}
