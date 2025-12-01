import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { MapPin, Briefcase, DollarSign, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { AuthButton } from '@/components/AuthButton';
import { ApplicationForm } from '@/app/jobs/[id]/ApplicationForm';

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: job } = await supabase
        .from('jobs')
        .select(`
      *,
      company:profiles(company_name)
    `)
        .eq('id', id)
        .single();

    if (!job) {
        notFound();
    }

    // Check if user has already applied
    const { data: { user } } = await supabase.auth.getUser();
    let hasApplied = false;

    if (user) {
        const { data: application } = await supabase
            .from('applications')
            .select('id')
            .eq('job_id', id)
            .eq('candidate_id', user.id)
            .single();

        if (application) hasApplied = true;
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl tracking-tight text-slate-900">
                        BlindResume
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link href="/jobs" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                            Find Jobs
                        </Link>
                        <AuthButton />
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <Link
                    href="/jobs"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-blue-600 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back to Jobs
                </Link>

                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="p-8 border-b border-slate-100">
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">{job.title}</h1>
                        <p className="text-xl text-slate-600 mb-6">
                            {job.company?.company_name || 'Confidential Company'}
                        </p>

                        <div className="flex flex-wrap gap-6 text-sm text-slate-500">
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                {job.location || 'Remote'}
                            </div>
                            <div className="flex items-center gap-2">
                                <Briefcase className="w-4 h-4" />
                                {job.experience_level}
                            </div>
                            {job.salary_range && (
                                <div className="flex items-center gap-2">
                                    <DollarSign className="w-4 h-4" />
                                    {job.salary_range}
                                </div>
                            )}
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                Posted {new Date(job.created_at).toLocaleDateString()}
                            </div>
                        </div>
                    </div>

                    <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-8">
                            <div className="prose prose-slate max-w-none">
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">About the Role</h3>
                                <p className="whitespace-pre-wrap text-slate-600 leading-relaxed">{job.description}</p>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-3">Required Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {job.skills.map((skill: string, i: number) => (
                                        <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="sticky top-24 p-6 bg-slate-50 rounded-xl border border-slate-200">
                                <h3 className="font-semibold text-slate-900 mb-4">Apply for this position</h3>
                                {hasApplied ? (
                                    <div className="p-4 bg-green-50 text-green-700 rounded-lg text-sm font-medium text-center border border-green-200">
                                        You have applied to this job.
                                    </div>
                                ) : (
                                    <ApplicationForm jobId={job.id} />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
