'use client';

import { useState } from 'react';
import { FileUpload } from '@/components/FileUpload';
import { ProcessingStep } from '@/components/ProcessingStep';
import { ResumeViewer } from '@/components/ResumeViewer';
import { SkillsList } from '@/components/SkillsList';
import { AuthButton } from '@/components/AuthButton';
import { createClient } from '@/lib/supabase/client';
import { FileText, Shield, Sparkles } from 'lucide-react';
import Link from 'next/link';

export function CandidateDashboard() {
    const supabase = createClient();
    const [status, setStatus] = useState<'idle' | 'uploading' | 'processing' | 'complete'>('idle');
    const [blindResume, setBlindResume] = useState<string>('');
    const [skills, setSkills] = useState<string[]>([]);
    const [isSaving, setIsSaving] = useState(false);
    const [originalFileUrl, setOriginalFileUrl] = useState<string>('');

    const handleFileSelect = async (file: File) => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                alert('Please sign in to upload a resume.');
                return;
            }

            setStatus('uploading');

            // 1. Upload to Supabase Storage
            const filename = `${Date.now()}-${file.name}`;
            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('uploads')
                .upload(filename, file);

            if (uploadError) throw uploadError;

            // Get signed URL (valid for 60 seconds, enough for the backend to download)
            const { data, error: signedUrlError } = await supabase.storage
                .from('uploads')
                .createSignedUrl(filename, 60);

            if (signedUrlError || !data?.signedUrl) throw signedUrlError || new Error('Failed to get signed URL');

            const signedUrl = data.signedUrl;

            setOriginalFileUrl(signedUrl);

            // 2. Process with Backend
            setStatus('processing');

            const response = await fetch('/api/anonymizeResume', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fileUrl: signedUrl, mimeType: file.type }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Processing failed');
            }

            const result = await response.json();
            setBlindResume(result.blindResumeMarkdown);
            setSkills(result.extractedSkills);
            setStatus('complete');

        } catch (error: any) {
            console.error(error);
            alert(error.message || 'Something went wrong. Please try again.');
            setStatus('idle');
        }
    };

    const handleSave = async () => {
        try {
            setIsSaving(true);
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                alert('Please sign in to save.');
                return;
            }

            const { error } = await supabase
                .from('blind_resumes')
                .insert({
                    user_id: user.id,
                    original_file_url: originalFileUrl,
                    blind_resume_markdown: blindResume,
                    extracted_skills: skills,
                });

            if (error) throw error;
            alert('Saved successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to save.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDownload = () => {
        // Simple download implementation for MVP
        const blob = new Blob([blindResume], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'blind-resume.md';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <main className="min-h-screen bg-slate-50 font-sans text-slate-900">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2">
                            <Shield className="w-6 h-6 text-blue-600" />
                            <span className="font-bold text-xl tracking-tight">BlindResume</span>
                        </Link>
                        <nav className="hidden md:flex gap-6">
                            <Link href="/jobs" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                                Find Jobs
                            </Link>
                        </nav>
                    </div>
                    <AuthButton />
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {status === 'idle' || status === 'uploading' ? (
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="mb-8 space-y-4">
                            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                                Hire Skills, <span className="text-blue-600">Not Biases</span>
                            </h1>
                            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                                Upload any resume to instantly generate a blind, skills-focused version.
                                Remove unconscious bias from your hiring process.
                            </p>
                        </div>

                        <FileUpload onFileSelect={handleFileSelect} isUploading={status === 'uploading'} />

                        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left">
                            <Feature
                                icon={<FileText className="w-6 h-6 text-blue-600" />}
                                title="Smart Extraction"
                                desc="Automatically parses PDF and DOCX files to understand context."
                            />
                            <Feature
                                icon={<Shield className="w-6 h-6 text-blue-600" />}
                                title="PII Removal"
                                desc="AI identifies and removes names, locations, and contact info."
                            />
                            <Feature
                                icon={<Sparkles className="w-6 h-6 text-blue-600" />}
                                title="Skill Highlight"
                                desc="Rebuilds the resume to emphasize capabilities and experience."
                            />
                        </div>
                    </div>
                ) : status === 'processing' ? (
                    <div className="flex flex-col items-center justify-center min-h-[60vh]">
                        <ProcessingStep />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        <div className="lg:col-span-3">
                            <button
                                onClick={() => setStatus('idle')}
                                className="mb-6 flex items-center text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors group"
                            >
                                <svg className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Back to Upload
                            </button>
                            <ResumeViewer
                                markdown={blindResume}
                                onSave={handleSave}
                                onDownload={handleDownload}
                                isSaving={isSaving}
                            />
                        </div>
                        <div className="lg:col-span-1">
                            <SkillsList skills={skills} />
                            <button
                                onClick={() => setStatus('idle')}
                                className="mt-4 w-full py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-blue-600 transition-all shadow-sm"
                            >
                                Upload Another Resume
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4 p-3 bg-blue-50 rounded-lg w-fit">{icon}</div>
            <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
            <p className="text-sm text-slate-600">{desc}</p>
        </div>
    );
}
