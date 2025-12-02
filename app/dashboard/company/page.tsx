'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import { JobCard } from '@/components/dashboard/JobCard';
import { ApplicantCard } from '@/components/dashboard/ApplicantCard';
import { Plus, Filter, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function CompanyDashboard() {
    const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'applicants'>('overview');
    const [jobs, setJobs] = useState<any[]>([]);
    const [applicants, setApplicants] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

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

            // Fetch Applicants (joined with jobs to filter by company)
            const { data: appsData } = await supabase
                .from('applications')
                .select(`
                    *,
                    jobs!inner(company_id, title),
                    profiles:candidate_id(
                        experience_level,
                        resume_url,
                        assessments(skill_name, score)
                    )
                `)
                .eq('jobs.company_id', user.id)
                .order('created_at', { ascending: false });

            // Transform data for ApplicantCard
            const formattedApps = appsData?.map(app => {
                // Process verified skills
                const verifiedSkills = app.profiles?.assessments?.reduce((acc: any[], curr: any) => {
                    // Keep only the highest score for each skill
                    const existing = acc.find(s => s.name === curr.skill_name);
                    if (!existing || curr.score > existing.score) {
                        return [
                            ...acc.filter(s => s.name !== curr.skill_name),
                            { name: curr.skill_name, score: curr.score }
                        ];
                    }
                    return acc;
                }, []) || [];

                return {
                    id: app.id,
                    skills_match: Math.floor(Math.random() * 30) + 70, // Mock match score
                    skills: app.extracted_skills || [],
                    verifiedSkills: verifiedSkills,
                    experience: app.profiles?.experience_level || 'Unknown',
                    status: app.status,
                    revealed: app.revealed,
                    applied_at: app.created_at,
                    job_title: app.jobs?.title,
                    blind_resume: app.blind_resume_markdown,
                    original_resume: app.profiles?.resume_url
                };
            }) || [];

            setApplicants(formattedApps);
            setLoading(false);
        };

        fetchData();
    }, []);

    const handleStatusUpdate = async (applicationId: string, newStatus: string, revealed: boolean = false) => {
        try {
            const { error } = await supabase
                .from('applications')
                .update({ status: newStatus, revealed })
                .eq('id', applicationId);

            if (error) throw error;

            // Update local state
            setApplicants(prev => prev.map(app =>
                app.id === applicationId
                    ? { ...app, status: newStatus, revealed }
                    : app
            ));
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Failed to update status');
        }
    };

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Dashboard</h1>
                    <p className="text-slate-400">Welcome back, here's what's happening today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                        {['overview', 'jobs', 'applicants'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab as any)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab
                                    ? 'bg-white/10 text-white shadow-sm'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                    <motion.div
                        key="overview"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8"
                    >
                        {/* Stats Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="p-6 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-2xl relative overflow-hidden">
                                <div className="relative z-10">
                                    <div className="text-slate-400 text-sm font-medium mb-1">Total Applicants</div>
                                    <div className="text-3xl font-bold text-white">{applicants.length}</div>
                                    <div className="text-green-400 text-xs font-medium mt-2 flex items-center gap-1">
                                        <ArrowUpRight className="w-3 h-3" /> +12% from last week
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <div className="text-slate-400 text-sm font-medium mb-1">Active Jobs</div>
                                <div className="text-3xl font-bold text-white">{jobs.length}</div>
                            </div>
                            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                <div className="text-slate-400 text-sm font-medium mb-1">Shortlisted</div>
                                <div className="text-3xl font-bold text-white">{applicants.filter(a => a.status === 'shortlisted').length}</div>
                            </div>
                            <div className="p-6 bg-purple-500/10 border border-purple-500/20 rounded-2xl">
                                <div className="text-purple-400 text-sm font-medium mb-1">Revealed</div>
                                <div className="text-3xl font-bold text-white">{applicants.filter(a => a.revealed).length}</div>
                            </div>
                        </div>

                        {/* Recent Activity Section */}
                        <div className="grid lg:grid-cols-2 gap-8">
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-lg font-bold text-white">Recent Applicants</h2>
                                    <button onClick={() => setActiveTab('applicants')} className="text-sm text-cyan-400 hover:text-cyan-300">View All</button>
                                </div>
                                <div className="space-y-3">
                                    {applicants.slice(0, 3).map((app) => (
                                        <ApplicantCard
                                            key={app.id}
                                            applicant={app}
                                            onShortlist={() => handleStatusUpdate(app.id, 'shortlisted')}
                                            onReject={() => handleStatusUpdate(app.id, 'rejected')}
                                            onReveal={() => handleStatusUpdate(app.id, 'shortlisted', true)}
                                        />
                                    ))}
                                    {applicants.length === 0 && (
                                        <div className="text-center py-8 text-slate-500 text-sm">No applicants yet.</div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-lg font-bold text-white">Active Jobs</h2>
                                    <Link href="/dashboard/company/jobs/new" className="text-sm text-cyan-400 hover:text-cyan-300">Post New</Link>
                                </div>
                                <div className="space-y-3">
                                    {jobs.slice(0, 3).map((job) => {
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
                                    {jobs.length === 0 && (
                                        <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10 border-dashed">
                                            <p className="text-slate-500 mb-4">No active jobs found.</p>
                                            <Link href="/dashboard/company/jobs/new" className="px-4 py-2 bg-white text-slate-900 rounded-lg font-medium text-sm hover:bg-slate-100">
                                                Create First Job
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'jobs' && (
                    <motion.div
                        key="jobs"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">All Jobs</h2>
                            <Link
                                href="/dashboard/company/jobs/new"
                                className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-xl font-bold hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20"
                            >
                                <Plus className="w-4 h-4" /> Post New Job
                            </Link>
                        </div>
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
                    </motion.div>
                )}

                {activeTab === 'applicants' && (
                    <motion.div
                        key="applicants"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">All Applicants</h2>
                            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-slate-300 rounded-xl hover:bg-white/10 transition-colors">
                                <Filter className="w-4 h-4" /> Filter
                            </button>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {applicants.map((app) => (
                                <ApplicantCard
                                    key={app.id}
                                    applicant={app}
                                    onShortlist={() => handleStatusUpdate(app.id, 'shortlisted')}
                                    onReject={() => handleStatusUpdate(app.id, 'rejected')}
                                    onReveal={() => handleStatusUpdate(app.id, 'shortlisted', true)}
                                />
                            ))}
                            {applicants.length === 0 && (
                                <div className="col-span-full text-center py-12 text-slate-500">
                                    No applicants found.
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
