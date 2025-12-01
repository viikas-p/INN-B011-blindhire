'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { CompanyWizard } from '@/components/onboarding/CompanyWizard';
import { CandidateWizard } from '@/components/onboarding/CandidateWizard';
import { Loader2 } from 'lucide-react';

export default function OnboardingPage() {
    const [role, setRole] = useState<'company' | 'candidate' | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push('/');
                return;
            }

            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', user.id)
                .single();

            if (profile) {
                setRole(profile.role as 'company' | 'candidate');
            } else {
                // Handle case where profile doesn't exist (shouldn't happen if auth flow is correct)
                router.push('/');
            }
            setLoading(false);
        };

        checkUser();
    }, [router, supabase]);

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
            </div>
        );
    }

    if (role === 'company') {
        return <CompanyWizard />;
    }

    if (role === 'candidate') {
        return <CandidateWizard />;
    }

    return null;
}
