'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { WelcomeStep } from './candidate/WelcomeStep';
import { ProfileStep } from './candidate/ProfileStep';
import { ResumeStep } from './candidate/ResumeStep';
import { ReviewStep } from './candidate/ReviewStep';
import { CategoriesStep } from './candidate/CategoriesStep';
import { AlertsStep } from './candidate/AlertsStep';

export function CandidateWizard() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<any>({});
    const router = useRouter();
    const supabase = createClient();

    const updateData = (newData: any) => {
        setFormData((prev: any) => ({ ...prev, ...newData }));
    };

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data: profile } = await supabase
                .from('profiles')
                .select('onboarding_step')
                .eq('id', user.id)
                .single();

            if (profile?.onboarding_step) {
                if (profile.onboarding_step >= 6) {
                    router.push('/dashboard/candidate');
                } else {
                    setStep(profile.onboarding_step + 1);
                }
            }
        };
        fetchProfile();
    }, [router, supabase]);

    const nextStep = async () => {
        const next = step + 1;
        setStep(next);

        // Save progress
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
            await supabase.from('profiles').update({ onboarding_step: step }).eq('id', user.id);
        }
    };

    const handleComplete = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // Save all data to profiles
            const { error } = await supabase
                .from('profiles')
                .update({
                    full_name: formData.full_name,
                    country: formData.country,
                    preferred_role: formData.preferred_role,
                    experience_level: formData.experience_level,
                    job_categories: formData.job_categories,
                    job_alerts: formData.job_alerts,
                    resume_url: formData.resume_url,
                    blind_resume_markdown: formData.blind_resume_md,
                    skills: formData.skills,
                    onboarding_step: 6
                })
                .eq('id', user.id);

            if (error) throw error;

            // Redirect to dashboard
            router.push('/dashboard/candidate');
        } catch (error) {
            console.error('Error saving profile:', error);
            alert('Failed to complete onboarding. Please try again.');
        }
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
            {/* Progress Bar */}
            <div className="h-1 bg-white/5 w-full fixed top-0 left-0 z-50">
                <motion.div
                    className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${(step / 6) * 100}%` }}
                    transition={{ duration: 0.5 }}
                />
            </div>

            {/* Header */}
            <div className="p-6 flex justify-between items-center">
                <div className="text-xl font-bold tracking-tight">BlindHire</div>
                <div className="text-sm text-slate-500 font-medium">Step {step} of 6</div>
            </div>

            {/* Content */}
            <div className="flex-1 flex items-center justify-center p-6">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <WelcomeStep onNext={nextStep} onSkip={() => router.push('/dashboard/candidate')} />
                        </motion.div>
                    )}
                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <ProfileStep data={formData} onUpdate={updateData} onNext={nextStep} />
                        </motion.div>
                    )}
                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <ResumeStep onUpdate={updateData} onNext={nextStep} />
                        </motion.div>
                    )}
                    {step === 4 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <ReviewStep data={formData} onNext={nextStep} />
                        </motion.div>
                    )}
                    {step === 5 && (
                        <motion.div
                            key="step5"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <CategoriesStep data={formData} onUpdate={updateData} onNext={nextStep} />
                        </motion.div>
                    )}
                    {step === 6 && (
                        <motion.div
                            key="step6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <AlertsStep data={formData} onUpdate={updateData} onComplete={handleComplete} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
