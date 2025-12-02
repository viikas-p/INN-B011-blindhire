'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { ArrowLeft, FileText, Upload, Download, Loader2, Eye } from 'lucide-react';

export default function CandidateResumePage() {
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [profile, setProfile] = useState<any>(null);
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push('/');
                return;
            }

            const { data } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (data) setProfile(data);
            setLoading(false);
        };

        fetchProfile();
    }, [router, supabase]);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const fileExt = file.name.split('.').pop();
            const fileName = `${user.id}/${Math.random()}.${fileExt}`;

            const { error: uploadError } = await supabase.storage
                .from('uploads')
                .upload(fileName, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('uploads')
                .getPublicUrl(fileName);

            // Call parse API
            const response = await fetch('/api/parse-resume', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fileUrl: publicUrl,
                    mimeType: file.type
                })
            });

            const result = await response.json();

            // Update profile
            const { error: updateError } = await supabase
                .from('profiles')
                .update({
                    resume_url: publicUrl,
                    blind_resume_markdown: result.blind_resume_md,
                    skills: result.skills,
                    experience_level: result.experience_level
                })
                .eq('id', user.id);

            if (updateError) throw updateError;

            // Refresh profile
            const { data: newProfile } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            setProfile(newProfile);
            alert('Resume updated successfully!');
        } catch (error) {
            console.error('Error uploading resume:', error);
            alert('Failed to upload resume.');
        } finally {
            setUploading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))] text-white p-6 md:p-8">
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Upload Section */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <Upload className="w-5 h-5 text-cyan-400" /> Update Resume
                        </h2>

                        <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-cyan-500/50 transition-colors bg-black/20">
                            <input
                                type="file"
                                id="resume-upload"
                                className="hidden"
                                accept=".pdf,.docx"
                                onChange={handleFileUpload}
                                disabled={uploading}
                            />
                            <label
                                htmlFor="resume-upload"
                                className={`cursor-pointer flex flex-col items-center gap-4 ${uploading ? 'opacity-50' : ''}`}
                            >
                                <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                                    {uploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <FileText className="w-8 h-8" />}
                                </div>
                                <div>
                                    <p className="font-medium text-white mb-1">
                                        {uploading ? 'Processing Resume...' : 'Click to Upload New Resume'}
                                    </p>
                                    <p className="text-sm text-slate-500">PDF or DOCX (Max 5MB)</p>
                                </div>
                            </label>
                        </div>

                        {profile?.resume_url && (
                            <div className="mt-6 p-4 bg-white/5 rounded-xl flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <FileText className="w-5 h-5 text-slate-400" />
                                    <span className="text-sm text-slate-300">Original Resume</span>
                                </div>
                                <a
                                    href={profile.resume_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 hover:bg-white/10 rounded-lg text-cyan-400 transition-colors"
                                >
                                    <Download className="w-4 h-4" />
                                </a>
                            </div>
                        )}
                    </div>

                    {/* Blind Resume Preview */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <Eye className="w-5 h-5 text-cyan-400" /> Blind Resume Preview
                            </h2>
                            {profile?.blind_resume_markdown && (
                                <button
                                    onClick={() => {
                                        const blob = new Blob([profile.blind_resume_markdown], { type: 'text/markdown' });
                                        const url = URL.createObjectURL(blob);
                                        const a = document.createElement('a');
                                        a.href = url;
                                        a.download = 'blind_resume.md';
                                        document.body.appendChild(a);
                                        a.click();
                                        document.body.removeChild(a);
                                        URL.revokeObjectURL(url);
                                    }}
                                    className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg text-sm font-medium transition-colors"
                                >
                                    <Download className="w-4 h-4" /> Download
                                </button>
                            )}
                        </div>

                        <div className="flex-1 bg-black/40 rounded-xl p-6 overflow-y-auto max-h-[500px] font-mono text-sm text-slate-300 whitespace-pre-wrap border border-white/5">
                            {profile?.blind_resume_markdown || 'No blind resume generated yet. Upload a resume to generate one.'}
                        </div>

                        <div className="mt-6">
                            <h3 className="text-sm font-medium text-slate-400 mb-3">Extracted Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {profile?.skills?.map((skill: string) => (
                                    <span key={skill} className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-lg text-xs font-medium border border-cyan-500/20">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
