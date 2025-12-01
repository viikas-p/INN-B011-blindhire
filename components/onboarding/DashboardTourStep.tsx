'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Users, Eye, BarChart3, ArrowRight, CheckCircle2 } from 'lucide-react';

interface DashboardTourStepProps {
    onNext: () => void;
    onSkip: () => void;
}

const tourSteps = [
    {
        icon: <LayoutDashboard className="w-12 h-12 text-cyan-400" />,
        title: "Jobs Dashboard",
        description: "Manage all your job postings in one place. Create new roles, track status, and view applicant counts at a glance.",
        image: "/dashboard-preview.png" // Placeholder
    },
    {
        icon: <Users className="w-12 h-12 text-purple-400" />,
        title: "Blind Applicant List",
        description: "View applicants without bias. Names, photos, and personal details are hidden. Focus purely on skills and experience.",
        image: "/applicants-preview.png"
    },
    {
        icon: <Eye className="w-12 h-12 text-blue-400" />,
        title: "Reveal & Shortlist",
        description: "Found a match? Click 'Reveal' to unlock the candidate's full profile and contact details. Only reveal who you want to interview.",
        image: "/reveal-preview.png"
    },
    {
        icon: <BarChart3 className="w-12 h-12 text-green-400" />,
        title: "Hiring Analytics",
        description: "Track your hiring funnel. See how many blind resumes you've reviewed and how much bias you've eliminated.",
        image: "/analytics-preview.png"
    }
];

export function DashboardTourStep({ onNext, onSkip }: DashboardTourStepProps) {
    const [currentStep, setCurrentStep] = useState(0);

    const handleNextStep = () => {
        if (currentStep < tourSteps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            onNext();
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full max-w-4xl mx-auto"
        >
            <div className="bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl grid lg:grid-cols-2">
                {/* Left: Visual */}
                <div className="relative bg-black/40 p-8 flex items-center justify-center border-r border-white/5">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="text-center"
                        >
                            <div className="w-32 h-32 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
                                {tourSteps[currentStep].icon}
                            </div>
                            {/* Simulated UI Preview */}
                            <div className="w-64 h-40 mx-auto bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                                <span className="text-slate-500 text-xs">Feature Preview UI</span>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Pagination Dots */}
                    <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
                        {tourSteps.map((_, idx) => (
                            <div
                                key={idx}
                                className={`w-2 h-2 rounded-full transition-all ${idx === currentStep ? 'bg-cyan-500 w-6' : 'bg-white/20'}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Right: Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="mb-8">
                        <div className="text-sm font-medium text-cyan-400 mb-2">Tour {currentStep + 1}/{tourSteps.length}</div>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                <h2 className="text-3xl font-bold text-white mb-4">{tourSteps[currentStep].title}</h2>
                                <p className="text-slate-400 text-lg leading-relaxed">
                                    {tourSteps[currentStep].description}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex items-center gap-4 mt-auto">
                        <button
                            onClick={onSkip}
                            className="text-slate-500 hover:text-white text-sm font-medium px-4 py-2"
                        >
                            Skip Tour
                        </button>
                        <button
                            onClick={handleNextStep}
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-all active:scale-[0.98]"
                        >
                            {currentStep === tourSteps.length - 1 ? 'Finish Tour' : 'Next Feature'}
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
