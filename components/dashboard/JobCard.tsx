'use client';

import { MapPin, Clock, Users, MoreHorizontal, Edit, Eye, Archive } from 'lucide-react';
import Link from 'next/link';

interface JobCardProps {
    job: {
        id: string;
        title: string;
        location: string;
        created_at: string;
        applicant_count?: number;
        shortlist_count?: number;
        reveal_count?: number;
        status?: 'active' | 'draft' | 'closed';
    };
}

export function JobCard({ job }: JobCardProps) {
    const daysAgo = Math.floor((new Date().getTime() - new Date(job.created_at).getTime()) / (1000 * 3600 * 24));

    return (
        <div className="group bg-white/5 border border-white/10 rounded-xl p-5 hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all relative">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        <Link href={`/dashboard/company/jobs/${job.id}`}>
                            {job.title}
                        </Link>
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {job.location || 'Remote'}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {daysAgo}d ago
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${job.status === 'active' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                job.status === 'draft' ? 'bg-slate-500/10 text-slate-400 border-slate-500/20' :
                                    'bg-red-500/10 text-red-400 border-red-500/20'
                            }`}>
                            {job.status || 'Active'}
                        </span>
                    </div>
                </div>
                <button className="p-1 text-slate-500 hover:text-white transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="p-2 bg-black/20 rounded-lg text-center">
                    <div className="text-lg font-bold text-white">{job.applicant_count || 0}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wide">Applied</div>
                </div>
                <div className="p-2 bg-black/20 rounded-lg text-center">
                    <div className="text-lg font-bold text-cyan-400">{job.shortlist_count || 0}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wide">Shortlist</div>
                </div>
                <div className="p-2 bg-black/20 rounded-lg text-center">
                    <div className="text-lg font-bold text-purple-400">{job.reveal_count || 0}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wide">Revealed</div>
                </div>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                <Link
                    href={`/dashboard/company/jobs/${job.id}`}
                    className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-medium text-slate-300 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                >
                    <Eye className="w-3 h-3" /> View
                </Link>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-medium text-slate-300 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                    <Edit className="w-3 h-3" /> Edit
                </button>
            </div>
        </div>
    );
}
