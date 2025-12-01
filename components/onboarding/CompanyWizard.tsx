'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { AnimatePresence } from 'framer-motion';
import { WelcomeStep } from '@/components/onboarding/WelcomeStep';
import { CompanyProfileStep } from '@/components/onboarding/CompanyProfileStep';
import { JobPostStep } from '@/components/onboarding/JobPostStep';
import { DashboardTourStep } from '@/components/onboarding/DashboardTourStep';
import { SuccessStep } from '@/components/onboarding/SuccessStep';
import { BeamsBackground } from '@/components/ui/beams-background';

export function CompanyWizard() {
    const [step, setStep] = useState(1);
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

            // Fetch current onboarding step from profile
            const { data: profile } = await supabase
                .from('profiles')
                .select('onboarding_step')
                .eq('id', user.id)
                .single();

            if (profile?.onboarding_step) {
                setStep(profile.onboarding_step < 5 ? profile.onboarding_step + 1 : 1);
            }

            setLoading(false);
        };

        checkUser();
    }, [router, supabase]);

    const handleNext = async () => {
        const nextStep = step + 1;
        setStep(nextStep);

        // Update progress in DB
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
            await supabase.from('profiles').update({ onboarding_step: step }).eq('id', user.id);
        }
    };

    const handleSkip = () => {
        router.push('/dashboard/company');
    };

    if (loading) return null;

    return (
        <BeamsBackground intensity="subtle" className="fixed inset-0 z-0">
            <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <WelcomeStep key="step1" onNext={handleNext} onSkip={handleSkip} />
                    )}
                    {step === 2 && (
                        <CompanyProfileStep key="step2" onNext={handleNext} onSkip={handleSkip} />
                    )}
                    {step === 3 && (
                        <JobPostStep key="step3" onNext={handleNext} onSkip={handleSkip} />
                    )}
                    {step === 4 && (
                        <DashboardTourStep key="step4" onNext={handleNext} onSkip={handleSkip} />
                    )}
                    {step === 5 && (
                        <SuccessStep key="step5" onNext={() => router.push('/dashboard/company')} />
                    )}
                </AnimatePresence>
            </div>
        </BeamsBackground>
    );
}
