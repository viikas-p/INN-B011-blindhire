'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { X, Mail, Lock, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
    const supabase = createClient();
    const router = useRouter();
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'candidate' | 'company'>('candidate');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    if (!isOpen) return null;

    const createProfile = async (userId: string, role: string) => {
        const { error } = await supabase.from('profiles').insert({
            id: userId,
            role: role
        });
        if (error) {
            console.error('Error creating profile:', error);
            // If error is duplicate key, it's fine, profile already exists
        }
    };

    const handleGoogleLogin = async () => {
        try {
            setLoading(true);
            setError(null);

            // Store role in cookie (server) and localStorage (client backup)
            document.cookie = `intended_role=${role}; path=/; max-age=300`;
            localStorage.setItem('intended_role', role);

            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });
            if (error) throw error;
        } catch (e: any) {
            setError(e.message);
            setLoading(false);
        }
    };

    const handleEmailAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setMessage(null);

        try {
            if (isSignUp) {
                // Store role in cookie (server) and localStorage (client backup)
                document.cookie = `intended_role=${role}; path=/; max-age=300`;
                localStorage.setItem('intended_role', role);

                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: `${window.location.origin}/auth/callback`,
                        data: { role },
                    },
                });
                if (error) throw error;

                if (data.session) {
                    await createProfile(data.session.user.id, role);
                    onClose();
                    // Redirect to onboarding for both roles
                    router.push('/onboarding');
                } else {
                    setMessage('Check your email for the confirmation link.');
                }
            } else {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;

                // Check profile for role to redirect correctly
                if (data.session) {
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('role')
                        .eq('id', data.session.user.id)
                        .maybeSingle();

                    let userRole = profile?.role;

                    // If profile missing, create it (default to candidate if unknown)
                    if (!userRole) {
                        userRole = 'candidate';
                        await createProfile(data.session.user.id, userRole);
                    }

                    onClose();
                    if (userRole === 'company') {
                        router.push('/dashboard/company');
                    } else {
                        router.push('/dashboard/candidate');
                    }
                } else {
                    onClose();
                }
            }
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-xl shadow-2xl animate-in zoom-in-95 duration-200">
                {/* Decorative gradient blob */}
                <div className="absolute -top-20 -right-20 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

                <div className="p-8 relative z-10">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
                            {isSignUp ? 'Create Account' : 'Welcome Back'}
                        </h2>
                        <p className="text-slate-400">
                            {isSignUp ? 'Join BlindHire to start your journey.' : 'Sign in to access your dashboard.'}
                        </p>
                    </div>

                    <div className="space-y-6">
                        {isSignUp && (
                            <div className="flex p-1 bg-neutral-800/50 rounded-xl border border-white/5">
                                <button
                                    type="button"
                                    onClick={() => setRole('candidate')}
                                    className={cn(
                                        "flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                                        role === 'candidate'
                                            ? "bg-white/10 text-white shadow-sm border border-white/10"
                                            : "text-slate-400 hover:text-slate-200"
                                    )}
                                >
                                    Candidate
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('company')}
                                    className={cn(
                                        "flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                                        role === 'company'
                                            ? "bg-white/10 text-cyan-400 shadow-sm border border-white/10"
                                            : "text-slate-400 hover:text-slate-200"
                                    )}
                                >
                                    Company
                                </button>
                            </div>
                        )}

                        <button
                            onClick={handleGoogleLogin}
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white text-slate-900 font-medium rounded-xl hover:bg-slate-100 transition-all disabled:opacity-50 shadow-lg shadow-white/5"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                            </svg>
                            Continue with Google
                        </button>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-transparent text-slate-500 backdrop-blur-xl">Or continue with email</span>
                            </div>
                        </div>

                        <form onSubmit={handleEmailAuth} className="space-y-4">
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-slate-300 ml-1">Email</label>
                                <div className="relative group">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                                        placeholder="name@example.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-slate-300 ml-1">Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                                    <input
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                                        placeholder="••••••••"
                                        minLength={6}
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="p-3 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl">
                                    {error}
                                </div>
                            )}

                            {message && (
                                <div className="p-3 text-sm text-green-400 bg-green-500/10 border border-green-500/20 rounded-xl">
                                    {message}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:from-cyan-400 hover:to-blue-500 transition-all disabled:opacity-50 shadow-lg shadow-cyan-500/20"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isSignUp ? 'Create Account' : 'Sign In')}
                            </button>
                        </form>

                        <div className="text-center text-sm">
                            <span className="text-slate-400">
                                {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                            </span>{' '}
                            <button
                                onClick={() => {
                                    setIsSignUp(!isSignUp);
                                    setError(null);
                                    setMessage(null);
                                }}
                                className="font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                            >
                                {isSignUp ? 'Sign in' : 'Sign up'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
