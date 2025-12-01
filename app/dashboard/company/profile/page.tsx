'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Building2, Globe, MapPin, Users, Upload, Loader2, Save } from 'lucide-react';

export default function CompanyProfilePage() {
    const supabase = createClient();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [logoUrl, setLogoUrl] = useState('');
    const [formData, setFormData] = useState({
        company_name: '',
        industry: '',
        company_size: '',
        location: '',
        hiring_challenges: [] as string[]
    });

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (data) {
                setFormData({
                    company_name: data.company_name || '',
                    industry: data.industry || '',
                    company_size: data.company_size || '',
                    location: data.location || '',
                    hiring_challenges: data.hiring_challenges || []
                });
                if (data.logo_url) setLogoUrl(data.logo_url);
            }
            setLoading(false);
        };

        fetchProfile();
    }, []);

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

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
        setSaving(true);

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { error } = await supabase
                .from('profiles')
                .update({
                    company_name: formData.company_name,
                    industry: formData.industry,
                    company_size: formData.company_size,
                    location: formData.location,
                    hiring_challenges: formData.hiring_challenges,
                    logo_url: logoUrl
                })
                .eq('id', user.id);

            if (error) throw error;
            alert('Profile updated successfully!');
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Failed to update profile.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="text-center py-12 text-slate-500">Loading profile...</div>;

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Company Profile</h1>
                <p className="text-slate-400">Manage your company information and branding.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 border border-white/10 rounded-2xl p-8">
                {/* Logo Upload */}
                <div className="flex items-center gap-6 mb-8">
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
                    <div>
                        <h3 className="text-white font-medium mb-1">Company Logo</h3>
                        <p className="text-sm text-slate-400">Recommended size: 400x400px</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Company Name</label>
                        <div className="relative">
                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                                type="text"
                                value={formData.company_name}
                                onChange={(e) => handleChange('company_name', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Industry</label>
                        <div className="relative">
                            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <select
                                value={formData.industry}
                                onChange={(e) => handleChange('industry', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all appearance-none"
                            >
                                <option value="" disabled className="bg-neutral-900">Select...</option>
                                <option value="Technology" className="bg-neutral-900">Technology</option>
                                <option value="Finance" className="bg-neutral-900">Finance</option>
                                <option value="Healthcare" className="bg-neutral-900">Healthcare</option>
                                <option value="Education" className="bg-neutral-900">Education</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <input
                                type="text"
                                value={formData.location}
                                onChange={(e) => handleChange('location', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Company Size</label>
                        <div className="relative">
                            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                            <select
                                value={formData.company_size}
                                onChange={(e) => handleChange('company_size', e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all appearance-none"
                            >
                                <option value="" disabled className="bg-neutral-900">Select...</option>
                                <option value="1-10" className="bg-neutral-900">1-10</option>
                                <option value="11-50" className="bg-neutral-900">11-50</option>
                                <option value="51-200" className="bg-neutral-900">51-200</option>
                                <option value="200+" className="bg-neutral-900">200+</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">Hiring Challenges</label>
                    <div className="flex flex-wrap gap-2">
                        {formData.hiring_challenges?.map((challenge) => (
                            <span key={challenge} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium border border-purple-500/20">
                                {challenge}
                            </span>
                        ))}
                        {(!formData.hiring_challenges || formData.hiring_challenges.length === 0) && (
                            <span className="text-slate-500 text-sm">No challenges selected.</span>
                        )}
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98] disabled:opacity-50"
                    >
                        {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
}
