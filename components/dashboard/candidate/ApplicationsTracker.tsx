'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Clock, CheckCircle, XCircle, Eye } from 'lucide-react';

export function ApplicationsTracker() {
    const [applications, setApplications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        const fetchApplications = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data } = await supabase
                .from('applications')
                .select('*, jobs(title, profiles(company_name))')
                .eq('candidate_id', user.id)
                .order('created_at', { ascending: false });

            if (data) setApplications(data);
            setLoading(false);
        };

        fetchApplications();
    }, [supabase]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'shortlisted': return 'text-green-400 bg-green-500/10 border-green-500/20';
            case 'rejected': return 'text-red-400 bg-red-500/10 border-red-500/20';
            case 'revealed': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
            default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
        }
    };

    if (loading) return <div className="text-slate-400">Loading applications...</div>;

    if (applications.length === 0) {
        return (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
                <p className="text-slate-400 mb-4">You haven't applied to any jobs yet.</p>
                <button className="px-4 py-2 bg-white text-slate-900 rounded-lg font-medium hover:bg-slate-100 transition-colors">
                    Find Jobs
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-white/10">
                <h3 className="font-bold text-white">Recent Applications</h3>
            </div>
            <div className="divide-y divide-white/5">
                {applications.map(app => (
                    <div key={app.id} className="p-4 hover:bg-white/5 transition-colors flex items-center justify-between group">
                        <div>
                            <div className="font-medium text-white mb-1">{app.jobs?.title}</div>
                            <div className="text-sm text-slate-500">{app.jobs?.profiles?.company_name}</div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)} capitalize`}>
                                {app.status}
                            </span>
                            <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                                <Eye className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
