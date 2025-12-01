'use client';

import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';

interface CategoriesStepProps {
    data: any;
    onUpdate: (data: any) => void;
    onNext: () => void;
}

const CATEGORIES = [
    'Software Engineering', 'Product Management', 'Design', 'Data Science',
    'Marketing', 'Sales', 'Customer Support', 'Finance',
    'Human Resources', 'Operations', 'Legal', 'Healthcare'
];

export function CategoriesStep({ data, onUpdate, onNext }: CategoriesStepProps) {
    const selected = data.job_categories || [];

    const toggleCategory = (category: string) => {
        if (selected.includes(category)) {
            onUpdate({ job_categories: selected.filter((c: string) => c !== category) });
        } else {
            if (selected.length < 5) {
                onUpdate({ job_categories: [...selected, category] });
            }
        }
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">What kind of jobs are you looking for?</h2>
                <p className="text-slate-400">Select up to 5 categories to personalize your feed.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {CATEGORIES.map((category) => {
                    const isSelected = selected.includes(category);
                    return (
                        <button
                            key={category}
                            onClick={() => toggleCategory(category)}
                            className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden group ${isSelected
                                    ? 'bg-cyan-500/20 border-cyan-500 text-white'
                                    : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:border-white/20'
                                }`}
                        >
                            <span className="relative z-10 font-medium">{category}</span>
                            {isSelected && (
                                <div className="absolute top-2 right-2 text-cyan-400">
                                    <Check className="w-4 h-4" />
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="flex justify-center">
                <button
                    onClick={onNext}
                    disabled={selected.length === 0}
                    className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98] flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Continue <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
