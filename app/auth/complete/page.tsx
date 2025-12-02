'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function AuthCompletePage() {
    const supabase = createClient();
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const completeAuth = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();

                if (!user) {
                    router.push('/');
                    return;
                }

                // 3. Determine final role
                const finalRole = intendedRole || currentRole || 'candidate';

                // 4. Ensure profile exists
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('id')
                    .eq('id', user.id)
                    .single();

                if (!profile) {
                    const { error: createError } = await supabase
                        .from('profiles')
                        .insert({
                            id: user.id,
                            role: finalRole,
                            full_name: user.user_metadata?.full_name || '',
                        });

                    if (createError) console.error('Profile creation error:', createError);
                } else if (intendedRole && intendedRole !== currentRole) {
                    // Update role if intended role is different
                    await supabase.auth.updateUser({
                        data: { role: intendedRole }
                    });

                    await supabase
                        .from('profiles')
                        .update({ role: intendedRole })
                        .eq('id', user.id);
                }

                // 3. Clear storage
                localStorage.removeItem('intended_role');

                // 4. Redirect based on final role
                const finalRole = intendedRole || currentRole || 'candidate';

                if (finalRole === 'company') {
                    router.push('/dashboard/company');
                } else {
                    window.location.href = '/'; // Candidate dashboard is home
                }

                router.refresh();

            } catch (err: any) {
                console.error('Auth completion error:', err);
                setError(err.message);
                // Fallback redirect
                setTimeout(() => router.push('/'), 2000);
            }
        };

        completeAuth();
    }, [supabase, router]);

    const [creating, setCreating] = useState(false);

    const handleRetry = async () => {
        setCreating(true);
        setError(null);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push('/auth/login');
                return;
            }

            const { error: insertError } = await supabase
                .from('profiles')
                .upsert({
                    id: user.id,
                    role: 'candidate', // Default fallback
                    full_name: user.user_metadata?.full_name || '',
                });

            if (insertError) throw insertError;

            window.location.href = '/';
        } catch (err: any) {
            console.error('Retry error:', err);
            setError(err.message);
        } finally {
            setCreating(false);
        }
    };

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-slate-100 max-w-md w-full">
                    <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Loader2 className="w-6 h-6 text-red-500" />
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 mb-2">Setup Failed</h2>
                    <p className="text-sm text-slate-500 mb-6">{error}</p>

                    <button
                        onClick={handleRetry}
                        disabled={creating}
                        className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Try Again'}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="text-center">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-slate-900">Setting up your account...</h2>
                <p className="text-slate-500 mt-2">Please wait a moment</p>
            </div>
        </div>
    );
}
