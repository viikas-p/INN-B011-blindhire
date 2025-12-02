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

            // Fetch applications joined with jobs and profiles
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

            if (appsData) {
                const transformedApps = appsData.map(app => {
                    // Process verified skills
                    const verifiedSkills = app.profiles?.assessments?.reduce((acc: any[], curr: any) => {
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
                });
                setApplicants(transformedApps);
            }
            setLoading(false);
        };

        fetchApplicants();
    }, []);

    const handleStatusUpdate = async (applicationId: string, newStatus: string, revealed: boolean = false) => {
        try {
            const { error } = await supabase
                .from('applications')
                .update({ status: newStatus, revealed })
                .eq('id', applicationId);

            if (error) throw error;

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
    );
}
