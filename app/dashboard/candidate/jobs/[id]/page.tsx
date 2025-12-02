'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, MapPin, DollarSign, Clock, Building2, CheckCircle, Loader2, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export default function JobDetailsPage() {
    const [job, setJob] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);
    const [applied, setApplied] = useState(false);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const router = useRouter();
    const params = useParams();
    const supabase = createClient();

    useEffect(() => {
        const fetchData = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push('/');
                return;
            }

            // Fetch Job
            const { data: jobData } = await supabase
                .from('jobs')
                .select('*, profiles(company_name, logo_url, company_size, industry)')
                .eq('id', params.id)
                .single();

            // Fetch Profile
            const { data: profileData } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            // Check Application
            const { data: appData } = await supabase
                .from('applications')
                .select('id')
                .eq('job_id', params.id)
                .eq('candidate_id', user.id)
                .single();

            if (jobData) setJob(jobData);
            if (profileData) setProfile(profileData);
            if (appData) setApplied(true);
            setLoading(false);
        };

        fetchData();
    }, [params.id, router, supabase]);

    const handleApply = async () => {
        if (!profile?.blind_resume_markdown) {
            alert('Please attach your blind resume only.');
            return;
        }

        setApplying(true);
        try {
            const { error } = await supabase.from('applications').insert({
                job_id: job.id,
                candidate_id: profile.id,
                blind_resume_markdown: profile.blind_resume_markdown,
                extracted_skills: profile.skills || [],
                status: 'applied'
            });

            if (error) throw error;
            setApplied(true);
            // Show toast or notification
        } catch (error) {
            console.error('Error applying:', error);
            alert('Failed to apply. Please try again.');
        } finally {
            setApplying(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
            </div>
        );
    }

    if (!job) return <div>Job not found</div>;

    return (
        <div className="min-h-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))] text-white">
            <div className="relative z-10 min-h-screen p-6 md:p-8 overflow-y-auto">
                <div className="max-w-4xl mx-auto">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Jobs
                    </button>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-2">{job.title}</h1>
                                <div className="flex items-center gap-2 text-lg text-slate-300">
                                    <Building2 className="w-5 h-5" />
                                    {job.profiles?.company_name}
                                </div>
                            </div>
                            {job.profiles?.logo_url && (
                                <img src={job.profiles.logo_url} alt="Logo" className="w-16 h-16 rounded-xl bg-white/10" />
                            )}
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <div className="flex items-center gap-2 text-slate-400 mb-1">
                                    <MapPin className="w-4 h-4" /> Location
                                </div>
                                <div className="text-white font-medium">{job.location}</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <div className="flex items-center gap-2 text-slate-400 mb-1">
                                    <DollarSign className="w-4 h-4" /> Salary
                                </div>
                                <div className="text-white font-medium">{job.salary_range}</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <div className="flex items-center gap-2 text-slate-400 mb-1">
                                    <Clock className="w-4 h-4" /> Experience
                                </div>
                                <div className="text-white font-medium">{job.experience_level}</div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <h2 className="text-xl font-bold text-white mb-4">About the Job</h2>
                                <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                                    {job.description}
                                </div>
                            </div>

                            {job.mandatory_skills && job.mandatory_skills.length > 0 && (
                                <div className="mb-8">
                                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                        <span className="w-2 h-8 bg-red-500 rounded-full"></span>
                                        Mandatory Skills
                                    </h2>
                                    <div className="flex flex-wrap gap-2">
                                        {job.mandatory_skills.map((skill: string) => (
                                            <span key={skill} className="px-3 py-1 bg-red-500/10 text-red-400 rounded-lg text-sm font-bold border border-red-500/20 flex items-center gap-1">
                                                {skill}
                                                <span className="text-xs opacity-70">★</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div>
                                <h2 className="text-xl font-bold text-white mb-4">Other Required Skills</h2>
                                <div className="flex flex-wrap gap-2">
                                    {job.skills?.map((skill: string) => (
                                        <span key={skill} className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-lg text-sm font-medium border border-cyan-500/20">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-white/10">
                            <h3 className="text-lg font-bold text-white mb-4">Application Attachments</h3>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
                                        <FileText className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-white">Blind Resume.md</div>
                                        <div className="text-xs text-slate-400">
                                            {profile?.blind_resume_markdown ? 'Ready to send' : 'No resume found'}
                                        </div>
                                    </div>
                                </div>
                                {profile?.blind_resume_markdown && (
                                    <button
                                        onClick={() => {
                                            const blob = new Blob([profile.blind_resume_markdown], { type: 'text/markdown' });
                                            const url = URL.createObjectURL(blob);
                                            window.open(url, '_blank');
                                        }}
                                        className="text-sm text-cyan-400 hover:text-cyan-300 font-medium"
                                    >
                                        Preview
                                    </button>
                                )}
                            </div>

                            <div className="flex justify-end gap-4">
                                {!profile?.blind_resume_markdown && (
                                    <button
                                        onClick={() => router.push('/dashboard/candidate')}
                                        className="px-6 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-bold hover:bg-white/10 transition-colors"
                                    >
                                        Upload Resume
                                    </button>
                                )}

                                {applied ? (
                                    <button disabled className="px-8 py-3 bg-green-500/20 text-green-400 rounded-xl font-bold flex items-center gap-2 cursor-not-allowed">
                                        <CheckCircle className="w-5 h-5" /> Application Sent
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleApply}
                                        disabled={applying || !profile?.blind_resume_markdown}
                                        className="px-8 py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-colors disabled:opacity-50 flex items-center gap-2"
                                    >
                                        {applying ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Application'}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
