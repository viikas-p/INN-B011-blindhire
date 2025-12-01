'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { JobCard } from './JobCard';
import { Search, Filter } from 'lucide-react';

export function JobFeed() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [applications, setApplications] = useState<Set<string>>(new Set());
    const supabase = createClient();

    useEffect(() => {
        const fetchJobs = async () => {
            const { data: jobsData } = await supabase
                .from('jobs')
                .select('*, profiles(company_name)')
                .order('created_at', { ascending: false });

            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data: apps } = await supabase
                    .from('applications')
                    .select('job_id')
                    .eq('candidate_id', user.id);

                if (apps) {
                    setApplications(new Set(apps.map(a => a.job_id)));
                }
            }

            if (jobsData) setJobs(jobsData);
            setLoading(false);
        };

        fetchJobs();
    }, [supabase]);

    const handleApply = async (jobId: string) => {
        // In a real app, this would open a modal or redirect to details
        // For now, we'll just redirect to details
        window.location.href = `/dashboard/candidate/jobs/${jobId}`;
    };

    if (loading) return <div className="text-slate-400">Loading jobs...</div>;

    return (
        <div className="space-y-6">
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search jobs by title or skill..."
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    />
                </div>
                <button className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
                    <Filter className="w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs.map(job => (
                    <JobCard
                        key={job.id}
                        job={job}
                        onApply={handleApply}
                        applied={applications.has(job.id)}
                    />
                ))}
            </div>
        </div>
    );
}
