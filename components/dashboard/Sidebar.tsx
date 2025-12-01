'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, Users, BarChart3, Settings, CreditCard, Building2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';

const navigation = [
    { name: 'Dashboard', href: '/dashboard/company', icon: LayoutDashboard },
    { name: 'My Jobs', href: '/dashboard/company/jobs', icon: Briefcase },
    { name: 'Applicants', href: '/dashboard/company/applicants', icon: Users },
    { name: 'Analytics', href: '/dashboard/company/analytics', icon: BarChart3 },
];

const secondaryNavigation = [
    { name: 'Company Profile', href: '/dashboard/company/profile', icon: Building2 },
    { name: 'Team Members', href: '/dashboard/company/team', icon: Users },
    { name: 'Billing', href: '/dashboard/company/billing', icon: CreditCard },
    { name: 'Settings', href: '/dashboard/company/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();
    const [profile, setProfile] = useState<any>(null);
    const supabase = createClient();

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data } = await supabase
                .from('profiles')
                .select('company_name, logo_url')
                .eq('id', user.id)
                .single();

            if (data) setProfile(data);
        };
        fetchProfile();
    }, []);

    return (
        <div className="hidden lg:flex flex-col w-64 bg-neutral-900/50 backdrop-blur-xl border-r border-white/5 h-screen fixed left-0 top-0 z-40">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">B</span>
                </div>
                <span className="text-white font-bold text-xl tracking-tight">BlindHire</span>
            </div>

            <nav className="flex-1 px-4 space-y-8 overflow-y-auto py-4">
                <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
                        Overview
                    </div>
                    <ul className="space-y-1">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href || (item.href !== '/dashboard/company' && pathname.startsWith(item.href));
                            return (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all",
                                            isActive
                                                ? "bg-cyan-500/10 text-cyan-400"
                                                : "text-slate-400 hover:text-white hover:bg-white/5"
                                        )}
                                    >
                                        <item.icon className="w-5 h-5" />
                                        {item.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
                        Management
                    </div>
                    <ul className="space-y-1">
                        {secondaryNavigation.map((item) => (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all",
                                        pathname === item.href
                                            ? "bg-cyan-500/10 text-cyan-400"
                                            : "text-slate-400 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    <item.icon className="w-5 h-5" />
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            <div className="p-4 border-t border-white/5">
                <div className="flex items-center gap-3 px-3 py-2">
                    {profile?.logo_url ? (
                        <img src={profile.logo_url} alt="Logo" className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white">
                            {profile?.company_name?.charAt(0) || 'C'}
                        </div>
                    )}
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{profile?.company_name || 'Company'}</p>
                        <p className="text-xs text-slate-500 truncate">Enterprise Plan</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
