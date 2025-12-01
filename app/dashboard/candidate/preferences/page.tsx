'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Loader2, Briefcase, Bell } from 'lucide-react';

const JOB_CATEGORIES = [
    "Frontend Development", "Backend Development", "Full Stack", "Mobile Development",
    "DevOps", "UI/UX Design", "Product Management", "Data Science",
    "Machine Learning", "QA / Testing", "Cybersecurity", "Cloud Architecture"
];

export default function CandidatePreferencesPage() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [categories, setCategories] = useState<string[]>([]);
    const [alerts, setAlerts] = useState({
        email: true,
        push: false
    });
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
                .select('job_categories, job_alerts')
                .eq('id', user.id)
                .single();

            if (data) {
                setCategories(data.job_categories || []);
                if (data.job_alerts) setAlerts(data.job_alerts);
            }
            setLoading(false);
        };

        fetchProfile();
    }, [router, supabase]);

    const toggleCategory = (category: string) => {
        setCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { error } = await supabase
                .from('profiles')
                .update({
                    job_categories: categories,
                    job_alerts: alerts
                })
                .eq('id', user.id);

            if (error) throw error;
            alert('Preferences updated successfully!');
        } catch (error) {
            console.error('Error updating preferences:', error);
            alert('Failed to update preferences.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))] text-white p-6 md:p-8">
            <div className="max-w-2xl mx-auto">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </button>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl mb-8">
                    <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <Briefcase className="w-6 h-6 text-cyan-400" /> Job Preferences
                    </h1>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-4">Interested Categories</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {JOB_CATEGORIES.map(category => (
                                    <button
                                        key={category}
                                        onClick={() => toggleCategory(category)}
                                        className={`px-4 py-3 rounded-xl text-sm font-medium text-left transition-all ${categories.includes(category)
                                                ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                                                : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                        <Bell className="w-5 h-5 text-cyan-400" /> Alert Settings
                    </h2>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                            <div>
                                <div className="font-medium text-white">Email Notifications</div>
                                <div className="text-sm text-slate-500">Receive job alerts via email</div>
                            </div>
                            <button
                                onClick={() => setAlerts(prev => ({ ...prev, email: !prev.email }))}
                                className={`w-12 h-6 rounded-full transition-colors relative ${alerts.email ? 'bg-cyan-500' : 'bg-white/10'
                                    }`}
                            >
                                <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${alerts.email ? 'translate-x-6' : 'translate-x-0'
                                    }`} />
                            </button>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                            <div>
                                <div className="font-medium text-white">Push Notifications</div>
                                <div className="text-sm text-slate-500">Receive alerts in browser</div>
                            </div>
                            <button
                                onClick={() => setAlerts(prev => ({ ...prev, push: !prev.push }))}
                                className={`w-12 h-6 rounded-full transition-colors relative ${alerts.push ? 'bg-cyan-500' : 'bg-white/10'
                                    }`}
                            >
                                <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${alerts.push ? 'translate-x-6' : 'translate-x-0'
                                    }`} />
                            </button>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                            Save Preferences
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
