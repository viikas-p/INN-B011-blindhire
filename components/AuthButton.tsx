'use client';

import { createClient } from '@/lib/supabase/client';
import { useState, useEffect } from 'react';
import { User } from '@supabase/supabase-js';
import { AuthModal } from './AuthModal';

export function AuthButton() {
    const supabase = createClient();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
            setLoading(false);
        };

        getUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, [supabase]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        window.location.href = '/';
    };

    if (!mounted) return <div className="h-10 w-24 bg-slate-100 rounded-md"></div>;

    if (loading) return <div className="h-10 w-24 bg-slate-100 animate-pulse rounded-md"></div>;

    if (user) {
        return (
            <div className="flex items-center gap-4">
                <span className="text-sm text-slate-600 hidden sm:inline">{user.email}</span>
                <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                    Sign Out
                </button>
            </div>
        );
    }

    return (
        <>
            <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
                Sign In
            </button>
            <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
