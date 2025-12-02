'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { JobCard } from './JobCard';
import { Search, Filter } from 'lucide-react';

export function JobFeed() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [applications, setApplications] = useState<Set<string>>(new Set());
    const [searchQuery, setSearchQuery] = useState('');
    const [userSkills, setUserSkills] = useState<string[]>([]);
    const supabase = createClient();

    useEffect(() => {
        const fetchData = async () => {
            const { data: { user } } = await supabase.auth.getUser();

            // Fetch Jobs
            const { data: jobsData } = await supabase
                .from('jobs')
                .select('*, profiles(company_name)')
                .order('created_at', { ascending: false });

            if (user) {
                // Fetch Applications
                const { data: apps } = await supabase
                    .from('applications')
                    .select('job_id')
                    .eq('candidate_id', user.id);

                if (apps) {
                    setApplications(new Set(apps.map(a => a.job_id)));
                }

                // Fetch User Skills for Matching
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('skills')
                    .eq('id', user.id)
                    .single();

                if (profile?.skills) {
                    setUserSkills(profile.skills);
                }
            }

            if (jobsData) setJobs(jobsData);
            setLoading(false);
        };

        fetchData();
    }, [supabase]);

    const handleApply = async (jobId: string) => {
        window.location.href = `/dashboard/candidate/jobs/${jobId}`;
    };

    // Filter and Sort Jobs
    const filteredJobs = jobs
        .map(job => {
            // Calculate Match Score
            const jobSkills = job.skills || [];
            const mandatorySkills = job.mandatory_skills || [];

            const matchingSkills = jobSkills.filter((s: string) =>
                userSkills.some(us => us.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(us.toLowerCase()))
            );

            const matchingMandatory = mandatorySkills.filter((s: string) =>
                userSkills.some(us => us.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(us.toLowerCase()))
            );

            let score = 0;
            if (jobSkills.length > 0) {
                score = (matchingSkills.length / jobSkills.length) * 100;
            }

            // Boost score if mandatory skills are met
            if (mandatorySkills.length > 0) {
                const mandatoryMatchRate = matchingMandatory.length / mandatorySkills.length;
                score = (score * 0.6) + (mandatoryMatchRate * 40); // Weighted average
            }

            return { ...job, matchScore: Math.round(score) };
        })
        .filter(job => {
            if (!searchQuery) return true;
            const q = searchQuery.toLowerCase();
            return (
                job.title.toLowerCase().includes(q) ||
                job.profiles?.company_name?.toLowerCase().includes(q) ||
                job.skills?.some((s: string) => s.toLowerCase().includes(q))
            );
        })
        .sort((a, b) => b.matchScore - a.matchScore); // Sort by best match

    if (loading) return <div className="text-slate-400">Loading jobs...</div>;

    return (
        <div className="space-y-6">
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search jobs by title, company or skill..."
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                    />
                </div>
                <button className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
                    <Filter className="w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            onApply={handleApply}
                            applied={applications.has(job.id)}
                            matchScore={job.matchScore}
                        />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-slate-500 bg-white/5 rounded-xl border border-white/5 border-dashed">
                        No jobs found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
}
