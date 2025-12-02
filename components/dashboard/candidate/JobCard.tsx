'use client';

import { useState } from 'react';
import { MapPin, DollarSign, Clock, Building2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

interface JobCardProps {
    job: any;
    onApply: (jobId: string) => void;
    applied?: boolean;
    matchScore?: number;
}

export function JobCard({ job, onApply, applied, matchScore }: JobCardProps) {
    const router = useRouter();

    const getMatchColor = (score: number) => {
        if (score >= 90) return 'text-green-400 bg-green-500/10 border-green-500/20';
        if (score >= 70) return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
        if (score >= 50) return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
        return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all group cursor-pointer"
            onClick={() => router.push(`/dashboard/candidate/jobs/${job.id}`)}
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{job.title}</h3>
                    <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                        <Building2 className="w-4 h-4" />
                        <span>{job.profiles?.company_name || 'Confidential Company'}</span>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                    {matchScore !== undefined && (
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 ${getMatchColor(matchScore)}`}>
                            {matchScore}% Match
                        </span>
                    )}
                    {applied && (
                        <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-medium border border-green-500/20">
                            Applied
                        </span>
                    )}
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
                {job.skills?.slice(0, 3).map((skill: string) => (
                    <span key={skill} className="px-2 py-1 bg-white/5 rounded text-xs text-slate-300 border border-white/5">
                        {skill}
                    </span>
                ))}
                {job.skills?.length > 3 && (
                    <span className="px-2 py-1 bg-white/5 rounded text-xs text-slate-500 border border-white/5">
                        +{job.skills.length - 3}
                    </span>
                )}
            </div>

            <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                </div>
                <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    {job.salary_range}
                </div>
                <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {job.experience_level}
                </div>
            </div>

            <button
                onClick={(e) => {
                    e.stopPropagation();
                    if (!applied) onApply(job.id);
                }}
                disabled={applied}
                className={`w-full py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${applied
                    ? 'bg-white/5 text-slate-500 cursor-not-allowed'
                    : 'bg-white text-slate-900 hover:bg-cyan-50'
                    }`}
            >
                {applied ? 'Application Sent' : 'View & Apply'}
                {!applied && <ArrowRight className="w-4 h-4" />}
            </button>
        </motion.div>
    );
}
