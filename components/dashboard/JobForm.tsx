'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Loader2, Briefcase, MapPin, DollarSign, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface JobFormProps {
    initialData?: {
        title: string;
        description: string;
        location: string;
        salary_range: string;
        experience_level: string;
        skills: string[];
    };
    mode?: 'create' | 'edit';
    jobId?: string;
}

export function JobForm({ initialData, mode = 'create', jobId }: JobFormProps) {
    const router = useRouter();
    const supabase = createClient();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        description: initialData?.description || '',
        location: initialData?.location || '',
        salary_range: initialData?.salary_range || '',
        experience_level: initialData?.experience_level || 'Mid-Level',
        skills: initialData?.skills.join(', ') || ''
    });

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error('Not authenticated');

            const jobData = {
                company_id: user.id,
                title: formData.title,
                description: formData.description,
                location: formData.location,
                salary_range: formData.salary_range,
                experience_level: formData.experience_level,
                skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean)
            };

            if (mode === 'create') {
                const { error } = await supabase.from('jobs').insert(jobData);
                if (error) throw error;
            } else {
                const { error } = await supabase.from('jobs').update(jobData).eq('id', jobId);
                if (error) throw error;
            }

            router.push('/dashboard/company/jobs');
            router.refresh();
        } catch (error) {
            console.error('Error saving job:', error);
            alert('Failed to save job. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <Link href="/dashboard/company/jobs" className="text-slate-400 hover:text-white flex items-center gap-2 mb-4 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to Jobs
                </Link>
                <h1 className="text-3xl font-bold text-white mb-2">
                    {mode === 'create' ? 'Post a New Job' : 'Edit Job'}
                </h1>
                <p className="text-slate-400">
                    {mode === 'create'
                        ? 'Create a detailed job posting to attract the best talent.'
                        : 'Update your job posting details.'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 border border-white/10 rounded-2xl p-8">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Job Title *</label>
                    <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={(e) => handleChange('title', e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                            placeholder="e.g. Senior Frontend Engineer"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Location *</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                                type="text"
                                required
                                value={formData.location}
                                onChange={(e) => handleChange('location', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                                placeholder="e.g. Remote, New York, NY"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Salary Range</label>
                        <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                                type="text"
                                value={formData.salary_range}
                                onChange={(e) => handleChange('salary_range', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                                placeholder="e.g. $120k - $150k"
                            />
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Experience Level</label>
                    <select
                        value={formData.experience_level}
                        onChange={(e) => handleChange('experience_level', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all appearance-none"
                    >
                        <option value="Internship" className="bg-neutral-900">Internship</option>
                        <option value="Entry Level" className="bg-neutral-900">Entry Level</option>
                        <option value="Mid-Level" className="bg-neutral-900">Mid-Level</option>
                        <option value="Senior" className="bg-neutral-900">Senior</option>
                        <option value="Lead" className="bg-neutral-900">Lead</option>
                        <option value="Executive" className="bg-neutral-900">Executive</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Required Skills (comma separated) *</label>
                    <input
                        type="text"
                        required
                        value={formData.skills}
                        onChange={(e) => handleChange('skills', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                        placeholder="e.g. React, TypeScript, Node.js, AWS"
                    />
                    <p className="text-xs text-slate-500 mt-1">These skills will be used to match candidates.</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Job Description *</label>
                    <textarea
                        required
                        value={formData.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all h-48 resize-y"
                        placeholder="Describe the role, responsibilities, and requirements..."
                    />
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98] disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (mode === 'create' ? 'Post Job' : 'Save Changes')}
                    </button>
                </div>
            </form>
        </div>
    );
}
