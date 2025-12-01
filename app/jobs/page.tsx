import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { MapPin, Briefcase, DollarSign, ArrowRight } from 'lucide-react';
import { AuthButton } from '@/components/AuthButton';

export default async function JobBoardPage() {
    const supabase = await createClient();

    const { data: jobs } = await supabase
        .from('jobs')
        .select(`
      *,
      company:profiles(company_name)
    `)
        .order('created_at', { ascending: false });

    return (
        <div className="min-h-screen bg-slate-50">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl tracking-tight text-slate-900">
                        BlindResume
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                            Dashboard
                        </Link>
                        <Link href="/jobs" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                            Find Jobs
                        </Link>
                        <AuthButton />
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
                        Find Your Next Role, <span className="text-blue-600">Bias-Free</span>
                    </h1>
                    <p className="text-lg text-slate-600">
                        Apply with your skills, not your background. Join companies that value what you can do.
                    </p>
                </div>

                <div className="grid gap-6">
                    {jobs?.map((job) => (
                        <Link
                            key={job.id}
                            href={`/jobs/${job.id}`}
                            className="group block bg-white rounded-xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-md transition-all"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                        {job.title}
                                    </h3>
                                    <p className="text-slate-600 font-medium mb-2">
                                        {job.company?.company_name || 'Confidential Company'}
                                    </p>

                                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            {job.location || 'Remote'}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Briefcase className="w-4 h-4" />
                                            {job.experience_level}
                                        </div>
                                        {job.salary_range && (
                                            <div className="flex items-center gap-1">
                                                <DollarSign className="w-4 h-4" />
                                                {job.salary_range}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                                    View Details <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                        </Link>
                    ))}
                    {jobs?.length === 0 && (
                        <div className="text-center py-16 bg-white rounded-xl border border-slate-200 border-dashed">
                            <p className="text-slate-500 text-lg">No open positions at the moment.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
