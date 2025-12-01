'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Loader2, Upload, FileText, CheckCircle } from 'lucide-react';
import { FileUpload } from '@/components/FileUpload';

export function ApplicationForm({ jobId }: { jobId: string }) {
    const supabase = createClient();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [existingResume, setExistingResume] = useState<any>(null);
    const [mode, setMode] = useState<'existing' | 'new'>('existing');
    const [newResumeMarkdown, setNewResumeMarkdown] = useState<string>('');

    useEffect(() => {
        const getUserAndResume = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);

            if (user) {
                // Fetch most recent blind resume
                const { data } = await supabase
                    .from('blind_resumes')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false })
                    .limit(1)
                    .single();

                if (data) {
                    setExistingResume(data);
                } else {
                    setMode('new');
                }
            }
        };
        getUserAndResume();
    }, [supabase]);

    const handleNewFileUpload = async (file: File) => {
        try {
            setLoading(true);
            // 1. Upload to Supabase
            const filename = `${Date.now()}-${file.name}`;
            const { error: uploadError } = await supabase.storage
                .from('uploads')
                .upload(filename, file);
            if (uploadError) throw uploadError;

            const { data: signedData } = await supabase.storage
                .from('uploads')
                .createSignedUrl(filename, 60);

            if (!signedData?.signedUrl) throw new Error('Failed to get signed URL');

            // 2. Anonymize
            const response = await fetch('/api/anonymizeResume', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fileUrl: signedData.signedUrl, mimeType: file.type }),
            });

            if (!response.ok) throw new Error('Processing failed');
            const result = await response.json();

            setNewResumeMarkdown(result.blindResumeMarkdown);

            // Save this new resume to their profile for future use
            await supabase.from('blind_resumes').insert({
                user_id: user.id,
                original_file_url: signedData.signedUrl,
                blind_resume_markdown: result.blindResumeMarkdown,
                extracted_skills: result.extractedSkills,
            });

        } catch (error) {
            console.error(error);
            alert('Failed to process resume');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);
            const resumeContent = mode === 'existing' ? existingResume.blind_resume_markdown : newResumeMarkdown;

            if (!resumeContent) {
                alert('No resume content found');
                return;
            }

            const { error } = await supabase.from('applications').insert({
                job_id: jobId,
                candidate_id: user.id,
                blind_resume_markdown: resumeContent,
            });

            if (error) throw error;

            router.refresh();
        } catch (error) {
            console.error(error);
            alert('Failed to submit application');
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="text-center py-6">
                <p className="text-slate-600 mb-4">Please sign in to apply.</p>
                {/* AuthButton is in header, so just point them there or show nothing */}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {existingResume && (
                <div className="flex p-1 bg-slate-200 rounded-lg">
                    <button
                        onClick={() => setMode('existing')}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'existing' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        Use Saved Resume
                    </button>
                    <button
                        onClick={() => setMode('new')}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'new' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        Upload New
                    </button>
                </div>
            )}

            {mode === 'existing' && existingResume ? (
                <div className="p-4 bg-white border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                            <FileText className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-medium text-slate-900">Blind Resume on File</p>
                            <p className="text-xs text-slate-500">Created {new Date(existingResume.created_at).toLocaleDateString()}</p>
                        </div>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-3 pl-11">
                        {existingResume.blind_resume_markdown.substring(0, 150)}...
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {!newResumeMarkdown ? (
                        <FileUpload onFileSelect={handleNewFileUpload} isUploading={loading} />
                    ) : (
                        <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <div>
                                <p className="font-medium text-green-900">Resume Processed</p>
                                <p className="text-sm text-green-700">Ready to submit with your application.</p>
                            </div>
                            <button
                                onClick={() => setNewResumeMarkdown('')}
                                className="ml-auto text-sm text-green-700 hover:underline"
                            >
                                Change
                            </button>
                        </div>
                    )}
                </div>
            )}

            <button
                onClick={handleSubmit}
                disabled={loading || (mode === 'new' && !newResumeMarkdown)}
                className="w-full flex items-center justify-center py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 shadow-lg shadow-blue-600/20"
            >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Application'}
            </button>
        </div>
    );
}
