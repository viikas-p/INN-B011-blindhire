'use client';

import { CheckCircle2, Circle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

const steps = [
    "Extracting content...",
    "Cleaning identity...",
    "Highlighting skills...",
    "Rebuilding resume..."
];

export function ProcessingStep() {
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
        }, 1500); // Simulate progress

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="flex flex-col gap-6">
                <div className="text-center mb-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-blue-600 mb-3">
                        <Loader2 className="w-6 h-6 animate-spin" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">Generating Blind Resume</h3>
                    <p className="text-sm text-slate-500">AI is removing personal identifiers...</p>
                </div>

                <div className="space-y-4">
                    {steps.map((step, index) => (
                        <div key={index} className="flex items-center gap-3">
                            {index < currentStep ? (
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                            ) : index === currentStep ? (
                                <div className="w-5 h-5 flex items-center justify-center">
                                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse" />
                                </div>
                            ) : (
                                <Circle className="w-5 h-5 text-slate-300" />
                            )}
                            <span className={cn(
                                "text-sm font-medium transition-colors duration-300",
                                index <= currentStep ? "text-slate-900" : "text-slate-400"
                            )}>
                                {step}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
