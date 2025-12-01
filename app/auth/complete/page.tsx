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

                // 1. Get role from localStorage or default to candidate
                const intendedRole = localStorage.getItem('intended_role');
                const currentRole = user.user_metadata?.role;

                // 2. If we have an intended role and it's different, update it
                if (intendedRole && intendedRole !== currentRole) {
                    // Update Auth User Metadata
                    await supabase.auth.updateUser({
                        data: { role: intendedRole }
                    });

                    // Update/Create Profile
                    const { error: profileError } = await supabase
                        .from('profiles')
                        .upsert({
                            id: user.id,
                            role: intendedRole,
                        });

                    if (profileError) console.error('Profile update error:', profileError);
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

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <p className="text-red-600 mb-2">Something went wrong</p>
                    <p className="text-sm text-slate-500">{error}</p>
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
