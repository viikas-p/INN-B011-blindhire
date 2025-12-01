'use client';

import { Bell, Search, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export function Header() {
    const router = useRouter();
    const supabase = createClient();



    return (
        <header className="h-16 border-b border-white/5 bg-neutral-900/50 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-30">
            {/* Search */}
            <div className="flex-1 max-w-xl">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search applicants, jobs..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
                <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-neutral-900" />
                </button>

                <div className="h-6 w-px bg-white/10" />

                <button
                    onClick={() => router.push('/dashboard/company/jobs/new')}
                    className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 text-cyan-400 text-sm font-medium rounded-lg hover:bg-cyan-500/20 transition-colors border border-cyan-500/20"
                >
                    <Plus className="w-4 h-4" />
                    Post Job
                </button>


            </div>
        </header>
    );
}
