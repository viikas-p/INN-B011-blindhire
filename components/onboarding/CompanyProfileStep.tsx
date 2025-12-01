'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Globe, Users, MapPin, Upload, Check, Loader2, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils';

interface CompanyProfileStepProps {
    onNext: () => void;
    onSkip: () => void;
}

export function CompanyProfileStep({ onNext, onSkip }: CompanyProfileStepProps) {
    const supabase = createClient();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        companyName: '',
        industry: '',
        companySize: '',
        location: '',
        hiringChallenges: [] as string[]
    });

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const toggleChallenge = (challenge: string) => {
        setFormData(prev => {
            const current = prev.hiringChallenges;
            if (current.includes(challenge)) {
                return { ...prev, hiringChallenges: current.filter(c => c !== challenge) };
            } else {
                if (current.length >= 3) return prev; // Max 3
                return { ...prev, hiringChallenges: [...current, challenge] };
            }
        });
    };

    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [logoUrl, setLogoUrl] = useState('');

    const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadingLogo(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const fileExt = file.name.split('.').pop();
            const fileName = `${user.id}/logo-${Date.now()}.${fileExt}`;

            const { error: uploadError } = await supabase.storage
                .from('uploads')
                .upload(fileName, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('uploads')
                .getPublicUrl(fileName);

            setLogoUrl(publicUrl);
        } catch (error) {
            console.error('Error uploading logo:', error);
            alert('Failed to upload logo.');
        } finally {
            setUploadingLogo(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                await supabase.from('profiles').update({
                    company_name: formData.companyName,
                    industry: formData.industry,
                    company_size: formData.companySize,
                    location: formData.location,
                    hiring_challenges: formData.hiringChallenges,
                    logo_url: logoUrl
                }).eq('id', user.id);
            }
            onNext();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-2xl mx-auto"
        >
            <div className="bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                {/* Progress */}
                <div className="flex items-center justify-between mb-8">
                    <div className="text-sm font-medium text-slate-400">Step 2 of 5</div>
                    <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-500 w-2/5 transition-all duration-500" />
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white mb-2">Tell us about your company</h2>
                    <p className="text-slate-400">This helps us match you with the best candidates.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Logo Upload */}
                    <div className="flex items-center justify-center mb-8">
                        <label className="relative cursor-pointer group">
                            <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={handleLogoUpload}
                                disabled={uploadingLogo}
                            />
                            <div className={`w-24 h-24 rounded-full bg-white/5 border-2 border-dashed border-white/10 flex flex-col items-center justify-center transition-all overflow-hidden ${logoUrl ? 'border-cyan-500/50' : 'hover:border-cyan-500/50 hover:bg-cyan-500/5'}`}>
                                {uploadingLogo ? (
                                    <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
                                ) : logoUrl ? (
                                    <img src={logoUrl} alt="Company Logo" className="w-full h-full object-cover" />
                                ) : (
                                    <>
                                        <Upload className="w-6 h-6 text-slate-500 group-hover:text-cyan-400 mb-1" />
                                        <span className="text-[10px] text-slate-500 font-medium group-hover:text-cyan-400">Upload Logo</span>
                                    </>
                                )}
                            </div>
                        </label>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1.5">Company Name *</label>
                            <div className="relative">
                                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="text"
                                    required
                                    value={formData.companyName}
                                    onChange={(e) => handleChange('companyName', e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                                    placeholder="e.g. Acme Corp"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1.5">Industry *</label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                    <select
                                        required
                                        value={formData.industry}
                                        onChange={(e) => handleChange('industry', e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                                    >
                                        <option value="" disabled className="bg-neutral-900">Select...</option>
                                        <option value="Technology" className="bg-neutral-900">Technology</option>
                                        <option value="Finance" className="bg-neutral-900">Finance</option>
                                        <option value="Healthcare" className="bg-neutral-900">Healthcare</option>
                                        <option value="Education" className="bg-neutral-900">Education</option>
                                        <option value="Other" className="bg-neutral-900">Other</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1.5">Location *</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                    <input
                                        type="text"
                                        required
                                        value={formData.location}
                                        onChange={(e) => handleChange('location', e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                                        placeholder="e.g. New York, Remote"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-3">Company Size *</label>
                            <div className="grid grid-cols-4 gap-2">
                                {['1-10', '11-50', '51-200', '200+'].map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => handleChange('companySize', size)}
                                        className={cn(
                                            "py-2 px-1 text-sm font-medium rounded-lg border transition-all",
                                            formData.companySize === size
                                                ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-400"
                                                : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10"
                                        )}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-3">Hiring Challenges (Max 3)</label>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    'High volume applications',
                                    'Hiring bias concerns',
                                    'Slow shortlisting',
                                    'Skills gap',
                                    'Remote hiring'
                                ].map((challenge) => (
                                    <button
                                        key={challenge}
                                        type="button"
                                        onClick={() => toggleChallenge(challenge)}
                                        className={cn(
                                            "py-1.5 px-3 text-xs font-medium rounded-full border transition-all",
                                            formData.hiringChallenges.includes(challenge)
                                                ? "bg-purple-500/20 border-purple-500/50 text-purple-300"
                                                : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10"
                                        )}
                                    >
                                        {challenge}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 pt-4">
                        <button
                            type="button"
                            onClick={onSkip}
                            className="px-6 py-3 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                        >
                            Skip & Edit Later
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98] disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                                <>
                                    Continue <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </motion.div>
    );
}
