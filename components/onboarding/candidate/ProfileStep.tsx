'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';

interface ProfileStepProps {
    data: any;
    onUpdate: (data: any) => void;
    onNext: () => void;
}

export function ProfileStep({ data, onUpdate, onNext }: ProfileStepProps) {
    const [errors, setErrors] = useState<any>({});

    const validate = () => {
        const newErrors: any = {};
        if (!data.full_name) newErrors.full_name = 'Full name is required';
        if (!data.country) newErrors.country = 'Country is required';
        if (!data.preferred_role) newErrors.preferred_role = 'Role is required';
        if (!data.experience_level) newErrors.experience_level = 'Experience is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validate()) {
            onNext();
        }
    };

    return (
        <div className="max-w-xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Tell us about yourself</h2>
                <p className="text-slate-400">We'll use this to match you with the right jobs.</p>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                            type="text"
                            value={data.full_name || ''}
                            onChange={(e) => onUpdate({ full_name: e.target.value })}
                            className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 transition-all ${errors.full_name ? 'border-red-500/50 focus:ring-red-500/20' : 'border-white/10 focus:ring-cyan-500/50'
                                }`}
                            placeholder="John Doe"
                        />
                    </div>
                    {errors.full_name && <p className="text-xs text-red-400 mt-1">{errors.full_name}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Country</label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <select
                            value={data.country || ''}
                            onChange={(e) => onUpdate({ country: e.target.value })}
                            className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white focus:outline-none focus:ring-2 transition-all appearance-none ${errors.country ? 'border-red-500/50 focus:ring-red-500/20' : 'border-white/10 focus:ring-cyan-500/50'
                                }`}
                        >
                            <option value="" disabled className="bg-neutral-900">Select Country</option>
                            <option value="India" className="bg-neutral-900">India</option>
                            <option value="United States" className="bg-neutral-900">United States</option>
                            <option value="United Kingdom" className="bg-neutral-900">United Kingdom</option>
                            <option value="Canada" className="bg-neutral-900">Canada</option>
                            <option value="Germany" className="bg-neutral-900">Germany</option>
                        </select>
                    </div>
                    {errors.country && <p className="text-xs text-red-400 mt-1">{errors.country}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Preferred Role</label>
                    <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                            type="text"
                            value={data.preferred_role || ''}
                            onChange={(e) => onUpdate({ preferred_role: e.target.value })}
                            className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 transition-all ${errors.preferred_role ? 'border-red-500/50 focus:ring-red-500/20' : 'border-white/10 focus:ring-cyan-500/50'
                                }`}
                            placeholder="e.g. Software Engineer"
                        />
                    </div>
                    {errors.preferred_role && <p className="text-xs text-red-400 mt-1">{errors.preferred_role}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Experience Level</label>
                    <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <select
                            value={data.experience_level || ''}
                            onChange={(e) => onUpdate({ experience_level: e.target.value })}
                            className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white focus:outline-none focus:ring-2 transition-all appearance-none ${errors.experience_level ? 'border-red-500/50 focus:ring-red-500/20' : 'border-white/10 focus:ring-cyan-500/50'
                                }`}
                        >
                            <option value="" disabled className="bg-neutral-900">Select Experience</option>
                            <option value="Student" className="bg-neutral-900">Student</option>
                            <option value="Fresher" className="bg-neutral-900">Fresher (0-1 years)</option>
                            <option value="Junior" className="bg-neutral-900">Junior (1-3 years)</option>
                            <option value="Mid-Level" className="bg-neutral-900">Mid-Level (3-5 years)</option>
                            <option value="Senior" className="bg-neutral-900">Senior (5+ years)</option>
                        </select>
                    </div>
                    {errors.experience_level && <p className="text-xs text-red-400 mt-1">{errors.experience_level}</p>}
                </div>

                <button
                    onClick={handleNext}
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-8"
                >
                    Continue <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
