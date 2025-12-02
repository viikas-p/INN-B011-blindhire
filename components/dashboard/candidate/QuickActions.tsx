'use client';

import { User, FileText, Briefcase, Settings, Brain } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function QuickActions() {
    const router = useRouter();

    const actions = [
        { icon: User, label: 'Profile', path: '/dashboard/candidate/profile' },
        { icon: FileText, label: 'Resume', path: '/dashboard/candidate/resume' },
        { icon: Brain, label: 'Test Skills', path: '/dashboard/candidate/assessment' },
        { icon: Briefcase, label: 'Preferences', path: '/dashboard/candidate/preferences' },
        { icon: Settings, label: 'Settings', path: '/dashboard/candidate/settings' },
    ];

    return (
        <div className="flex gap-4 overflow-x-auto pb-2">
            {actions.map((action) => (
                <button
                    key={action.label}
                    onClick={() => router.push(action.path)}
                    className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all min-w-[140px]"
                >
                    <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
                        <action.icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-white">{action.label}</span>
                </button>
            ))}
        </div>
    );
}
