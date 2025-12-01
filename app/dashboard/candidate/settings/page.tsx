'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Settings, LogOut, Trash2 } from 'lucide-react';

export default function CandidateSettingsPage() {
    const [email, setEmail] = useState('');
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user && user.email) {
                setEmail(user.email);
            } else {
                router.push('/');
            }
        };

        fetchUser();
    }, [router, supabase]);

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push('/');
    };

    return (
        <div className="min-h-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))] text-white p-6 md:p-8">
            <div className="max-w-2xl mx-auto">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </button>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                    <h1 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                        <Settings className="w-6 h-6 text-cyan-400" /> Account Settings
                    </h1>

                    <div className="space-y-8">
                        <div>
                            <h2 className="text-lg font-medium text-white mb-4">Account Information</h2>
                            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                <label className="block text-sm text-slate-500 mb-1">Email Address</label>
                                <div className="text-white font-mono">{email}</div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-white/10">
                            <h2 className="text-lg font-medium text-white mb-4">Session Management</h2>
                            <button
                                onClick={handleSignOut}
                                className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-colors flex items-center justify-center gap-2"
                            >
                                <LogOut className="w-4 h-4" /> Sign Out
                            </button>
                        </div>

                        <div className="pt-8 border-t border-white/10">
                            <h2 className="text-lg font-medium text-red-400 mb-4">Danger Zone</h2>
                            <div className="p-4 bg-red-500/5 border border-red-500/10 rounded-xl">
                                <p className="text-sm text-slate-400 mb-4">
                                    Once you delete your account, there is no going back. Please be certain.
                                </p>
                                <button className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors flex items-center justify-center gap-2 font-medium">
                                    <Trash2 className="w-4 h-4" /> Delete Account
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
