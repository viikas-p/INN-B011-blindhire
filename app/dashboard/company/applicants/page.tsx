'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ApplicantCard } from '@/components/dashboard/ApplicantCard';
import { Filter, Search } from 'lucide-react';

export default function ApplicantsPage() {
    const supabase = createClient();
    const [applicants, setApplicants] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplicants = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // Fetch all jobs for this company first
            const { data: jobs } = await supabase
                .from('jobs')
                .select('id')
                .eq('company_id', user.id);

            if (jobs && jobs.length > 0) {
                const jobIds = jobs.map(j => j.id);

                // Fetch applications for these jobs
                const { data: appsData, error } = await supabase
                    .from('applications')
                    .select(`
                        *,
                        candidate:profiles!candidate_id(id, role)
                    `)
                    .in('job_id', jobIds)
                    .order('created_at', { ascending: false });

                if (appsData) {
                    const transformedApps = appsData.map(app => ({
                        id: app.id,
                        skills_match: 88,
                        skills: ['React', 'Node.js', 'TypeScript'],
                        experience: '4 Years',
                        status: app.status,
                        revealed: app.revealed,
                        applied_at: app.created_at
                    }));
                    setApplicants(transformedApps);
                }
            }
            setLoading(false);
        };

        fetchApplicants();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">All Applicants</h1>
                    <p className="text-slate-400">Manage candidates across all your job postings.</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search skills..."
                            className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-slate-300 rounded-xl hover:bg-white/10 transition-colors">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-12 text-slate-500">Loading applicants...</div>
            ) : applicants.length === 0 ? (
                <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10 border-dashed">
                    <p className="text-slate-500">No applicants found.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {applicants.map((app) => (
                        <ApplicantCard key={app.id} applicant={app} />
                    ))}
                </div>
            )}
        </div>
    );
}
