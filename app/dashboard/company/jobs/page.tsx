'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { JobCard } from '@/components/dashboard/JobCard';
import { Plus, Search, Filter } from 'lucide-react';
import Link from 'next/link';

export default function JobsListPage() {
    const supabase = createClient();
    const [jobs, setJobs] = useState<any[]>([]);
    const [applicants, setApplicants] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // Fetch Jobs
            const { data: jobsData } = await supabase
                .from('jobs')
                .select('*')
                .eq('company_id', user.id)
                .order('created_at', { ascending: false });

            setJobs(jobsData || []);

            // Fetch Applicants to calculate counts
            const { data: appsData } = await supabase
                .from('applications')
                .select('job_id, status, revealed')
                .eq('jobs.company_id', user.id)
                .select(`
                    job_id,
                    status,
                    revealed,
                    jobs!inner(company_id)
                `)
                .eq('jobs.company_id', user.id);

            setApplicants(appsData || []);
            setLoading(false);
        };

        fetchData();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">My Jobs</h1>
                    <p className="text-slate-400">Manage your active job postings and drafts.</p>
                </div>
                <Link
                    href="/dashboard/company/jobs/new"
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98]"
                >
                    <Plus className="w-5 h-5" /> Post New Job
                </Link>
            </div>

            <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search jobs..."
                        className="w-full bg-transparent border-none pl-10 pr-4 py-2 text-white placeholder:text-slate-500 focus:ring-0"
                    />
                </div>
                <div className="h-6 w-px bg-white/10" />
                <button className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white transition-colors">
                    <Filter className="w-4 h-4" /> Filter
                </button>
            </div>

            {loading ? (
                <div className="text-center py-12 text-slate-500">Loading jobs...</div>
            ) : jobs.length === 0 ? (
                <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10 border-dashed">
                    <p className="text-slate-500 mb-4">No jobs posted yet.</p>
                    <Link href="/dashboard/company/jobs/new" className="text-cyan-400 hover:text-cyan-300 font-medium">
                        Create your first job post
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-4">
                    {jobs.map((job) => {
                        const jobApplicants = applicants.filter(a => a.job_id === job.id);
                        return (
                            <JobCard
                                key={job.id}
                                job={{
                                    ...job,
                                    status: 'active',
                                    applicant_count: jobApplicants.length,
                                    shortlist_count: jobApplicants.filter(a => a.status === 'shortlisted').length,
                                    reveal_count: jobApplicants.filter(a => a.revealed).length
                                }}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
}
