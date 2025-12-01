'use client';

import { motion } from 'framer-motion';

interface ProfileCompletionWidgetProps {
    profile: any;
}

export function ProfileCompletionWidget({ profile }: ProfileCompletionWidgetProps) {
    const calculateProgress = () => {
        if (!profile) return 0;
        let score = 0;
        if (profile.full_name) score += 20;
        if (profile.resume_url) score += 20;
        if (profile.blind_resume_markdown) score += 20;
        if (profile.skills?.length > 0) score += 20;
        if (profile.job_categories?.length > 0) score += 20;
        return score;
    };

    const progress = calculateProgress();

    return (
        <div className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-end mb-4">
                <div>
                    <h3 className="font-bold text-white mb-1">Profile Completion</h3>
                    <p className="text-sm text-slate-400">Complete your profile to get better matches.</p>
                </div>
                <div className="text-2xl font-bold text-cyan-400">{progress}%</div>
            </div>

            <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden mb-4">
                <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                />
            </div>

            {progress < 100 && (
                <button className="w-full py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-colors">
                    Complete Profile
                </button>
            )}
        </div>
    );
}
