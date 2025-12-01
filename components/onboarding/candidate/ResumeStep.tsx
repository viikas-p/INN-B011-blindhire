'use client';

import { useState, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { motion } from 'framer-motion';
import { Upload, FileText, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

interface ResumeStepProps {
    onNext: () => void;
    onUpdate: (data: any) => void;
}

export function ResumeStep({ onNext, onUpdate }: ResumeStepProps) {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('idle'); // idle, uploading, processing, complete
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setStatus('uploading');

        try {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error('User not authenticated');

            // 1. Upload to Supabase Storage (using 'uploads' bucket)
            const fileExt = file.name.split('.').pop();
            const fileName = `${user.id}/${Date.now()}.${fileExt}`;
            const { error: uploadError, data: uploadData } = await supabase.storage
                .from('uploads')
                .upload(fileName, file);

            if (uploadError) throw uploadError;

            // Get public URL
            const { data: { publicUrl } } = supabase.storage
                .from('uploads')
                .getPublicUrl(fileName);

            setProgress(50);
            setStatus('processing');

            // 2. Call Parse API
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/api/parse-resume', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error('Failed to parse resume');

            const result = await response.json();

            setProgress(100);
            setStatus('complete');
            setUploading(false);

            // 3. Update State
            onUpdate({
                resume_url: publicUrl,
                blind_resume_md: result.blind_resume_md,
                skills: result.skills,
                experience_level: result.experience_level
            });

        } catch (error) {
            console.error('Error processing resume:', error);
            setStatus('idle'); // Reset on error
            setUploading(false);
            alert('Failed to upload or parse resume. Please try again.');
        }
    };

    return (
        <div className="max-w-xl mx-auto text-center">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Upload your Resume</h2>
                <p className="text-slate-400">We'll remove your personal info and highlight your skills.</p>
            </div>

            {status === 'idle' && (
                <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-white/10 rounded-3xl p-12 hover:border-cyan-500/50 hover:bg-white/5 transition-all cursor-pointer group"
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept=".pdf,.docx"
                        onChange={handleFileChange}
                    />
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                        <Upload className="w-10 h-10 text-slate-400 group-hover:text-cyan-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Click to upload or drag and drop</h3>
                    <p className="text-sm text-slate-500">PDF or DOCX (Max 10MB)</p>
                </div>
            )}

            {status !== 'idle' && (
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                    <div className="mb-6">
                        {status === 'complete' ? (
                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-400">
                                <CheckCircle2 className="w-8 h-8" />
                            </div>
                        ) : (
                            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto text-cyan-400">
                                <Loader2 className="w-8 h-8 animate-spin" />
                            </div>
                        )}
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">
                        {status === 'uploading' && 'Uploading Resume...'}
                        {status === 'processing' && 'Removing Personal Info...'}
                        {status === 'complete' && 'Blind Resume Ready!'}
                    </h3>

                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-4">
                        <motion.div
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                        />
                    </div>

                    <p className="text-sm text-slate-400">
                        {status === 'processing' && 'Our AI is extracting your skills and experience.'}
                        {status === 'complete' && 'Your resume has been processed successfully.'}
                    </p>

                    {status === 'complete' && (
                        <button
                            onClick={onNext}
                            className="w-full py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors mt-6 flex items-center justify-center gap-2"
                        >
                            Review Blind Resume <ArrowRight className="w-5 h-5" />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
