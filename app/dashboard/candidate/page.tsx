'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { ResumeOverviewCard } from '@/components/dashboard/candidate/ResumeOverviewCard';
import { JobFeed } from '@/components/dashboard/candidate/JobFeed';
import { ApplicationsTracker } from '@/components/dashboard/candidate/ApplicationsTracker';
import { NotificationsWidget } from '@/components/dashboard/candidate/NotificationsWidget';
import { ProfileCompletionWidget } from '@/components/dashboard/candidate/ProfileCompletionWidget';
import { QuickActions } from '@/components/dashboard/candidate/QuickActions';
import { Loader2 } from 'lucide-react';

export default function CandidateDashboard() {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push('/');
                return;
            }

            const { data } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (data) {
                setProfile(data);
            }
            setLoading(false);
        };

        fetchProfile();
    }, [router, supabase]);

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))] text-white">
            <div className="relative z-10 min-h-screen p-6 md:p-8 overflow-y-auto">
                <div className="max-w-7xl mx-auto space-y-8">
                    {/* Header */}
                    <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-1">
                                Welcome back, {profile?.full_name?.split(' ')[0] || 'Candidate'}!
                            </h1>
                            <p className="text-slate-400">Here's what's happening with your job search.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={async () => {
                                    await supabase.auth.signOut();
                                    router.push('/');
                                }}
                                className="px-4 py-2 bg-white/5 border border-white/10 text-slate-300 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium"
                            >
                                Sign Out
                            </button>
                        </div>
                    </header>

                    {/* Quick Actions */}
                    <QuickActions />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Column */}
                        <div className="lg:col-span-2 space-y-8">
                            <ResumeOverviewCard profile={profile} />

                            <div>
                                <h2 className="text-xl font-bold text-white mb-4">Recommended Jobs</h2>
                                <JobFeed />
                            </div>
                        </div>

                        {/* Sidebar Column */}
                        <div className="space-y-8">
                            <ProfileCompletionWidget profile={profile} />
                            <NotificationsWidget />
                            <ApplicationsTracker />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
