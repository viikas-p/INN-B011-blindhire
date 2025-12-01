'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { ApplicantCard } from '@/components/dashboard/ApplicantCard';
import { ArrowLeft, MapPin, Clock, DollarSign, Briefcase, Filter, MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function JobDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const supabase = createClient();
    const [job, setJob] = useState<any>(null);
    const [applicants, setApplicants] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'shortlisted' | 'rejected'>('all');

    useEffect(() => {
        const fetchJobAndApplicants = async () => {
            const { data: jobData, error: jobError } = await supabase
                .from('jobs')
                .select('*')
                .eq('id', params.id)
                .single();

            if (jobError) {
                console.error('Error fetching job:', jobError);
                return;
            }
            setJob(jobData);

            const { data: appsData, error: appsError } = await supabase
                .from('applications')
                .select(`
                    *,
                    candidate:profiles!candidate_id(id, role) 
                `)
                .eq('job_id', params.id)
                .order('created_at', { ascending: false });

            if (appsError) {
                console.error('Error fetching applicants:', appsError);
            } else {
                // Transform data to match ApplicantCard props
                // Note: In a real app, we'd parse the markdown or store structured skills
                // For now, we'll mock the skills/match score if not present
                const transformedApps = appsData.map(app => ({
                    id: app.id,
                    skills_match: 85, // Static mock score
                    skills: ['React', 'Node.js', 'TypeScript'], // Mock skills
                    experience: '3+ Years', // Mock exp
                    status: app.status,
                    revealed: app.revealed,
                    applied_at: app.created_at
                }));
                setApplicants(transformedApps);
            }
            setLoading(false);
        };

        if (params.id) {
            fetchJobAndApplicants();
        }
    }, [params.id, supabase]);

    const handleStatusUpdate = async (appId: string, newStatus: string, revealed: boolean = false) => {
        try {
            const { error } = await supabase
                .from('applications')
                .update({ status: newStatus, revealed })
                .eq('id', appId);

            if (error) throw error;

            setApplicants(prev => prev.map(app =>
                app.id === appId ? { ...app, status: newStatus, revealed } : app
            ));
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Failed to update status');
        }
    };

    const handleDeleteJob = async () => {
        if (!confirm('Are you sure you want to delete this job? This cannot be undone.')) return;

        try {
            const { error } = await supabase.from('jobs').delete().eq('id', job.id);
            if (error) throw error;
            router.push('/dashboard/company/jobs');
        } catch (error) {
            console.error('Error deleting job:', error);
            alert('Failed to delete job');
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-400">Loading job details...</div>;
    if (!job) return <div className="p-8 text-center text-slate-400">Job not found</div>;

    const filteredApplicants = applicants.filter(app =>
        filter === 'all' ? true : app.status === filter
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <Link href="/dashboard/company/jobs" className="text-slate-400 hover:text-white flex items-center gap-2 mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to Jobs
                </Link>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 flex gap-2">
                        <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                            <Edit className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleDeleteJob}
                            className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>

                    <h1 className="text-3xl font-bold text-white mb-4">{job.title}</h1>

                    <div className="flex flex-wrap gap-6 text-slate-400 text-sm mb-6">
                        <span className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-cyan-400" /> {job.location}
                        </span>
                        <span className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-purple-400" /> {job.experience_level}
                        </span>
                        <span className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-green-400" /> {job.salary_range}
                        </span>
                        <span className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-blue-400" /> Posted {new Date(job.created_at).toLocaleDateString()}
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {job.skills?.map((skill: string) => (
                            <span key={skill} className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-slate-200">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Applicants Section */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        Applicants <span className="bg-white/10 text-slate-300 px-2 py-0.5 rounded-full text-sm">{applicants.length}</span>
                    </h2>

                    <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${filter === 'all' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilter('shortlisted')}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${filter === 'shortlisted' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            Shortlisted
                        </button>
                        <button
                            onClick={() => setFilter('rejected')}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${filter === 'rejected' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            Passed
                        </button>
                    </div>
                </div>

                {filteredApplicants.length === 0 ? (
                    <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10 border-dashed">
                        <p className="text-slate-500">No applicants found with this status.</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredApplicants.map((app) => (
                            <ApplicantCard
                                key={app.id}
                                applicant={app}
                                onShortlist={() => handleStatusUpdate(app.id, 'shortlisted')}
                                onReject={() => handleStatusUpdate(app.id, 'rejected')}
                                onReveal={() => handleStatusUpdate(app.id, 'shortlisted', true)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
