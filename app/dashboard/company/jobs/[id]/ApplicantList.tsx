'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Eye, EyeOff, CheckCircle, XCircle, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '@/lib/utils';

interface Application {
    id: string;
    blind_resume_markdown: string;
    status: 'applied' | 'shortlisted' | 'rejected';
    revealed: boolean;
    created_at: string;
    candidate: {
        full_name: string | null;
    };
}

export function ApplicantList({ applications: initialApplications }: { applications: Application[] }) {
    const [applications, setApplications] = useState(initialApplications);
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);
    const supabase = createClient();

    const handleReveal = async (appId: string) => {
        try {
            const { error } = await supabase
                .from('applications')
                .update({ revealed: true, status: 'shortlisted' })
                .eq('id', appId);

            if (error) throw error;

            setApplications(apps => apps.map(app =>
                app.id === appId ? { ...app, revealed: true, status: 'shortlisted' } : app
            ));

            if (selectedApp?.id === appId) {
                setSelectedApp(prev => prev ? { ...prev, revealed: true, status: 'shortlisted' } : null);
            }
        } catch (error) {
            console.error('Error revealing candidate:', error);
            alert('Failed to reveal candidate');
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* List */}
            <div className="lg:col-span-1 space-y-4">
                {applications.map((app) => (
                    <div
                        key={app.id}
                        onClick={() => setSelectedApp(app)}
                        className={cn(
                            "p-4 rounded-xl border cursor-pointer transition-all",
                            selectedApp?.id === app.id
                                ? "bg-blue-50 border-blue-500 shadow-sm"
                                : "bg-white border-slate-200 hover:border-blue-300"
                        )}
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className={cn(
                                "px-2 py-1 rounded-full text-xs font-medium",
                                app.status === 'shortlisted' ? "bg-green-100 text-green-700" :
                                    app.status === 'rejected' ? "bg-red-100 text-red-700" :
                                        "bg-slate-100 text-slate-700"
                            )}>
                                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                            </span>
                            <span className="text-xs text-slate-500">
                                {new Date(app.created_at).toLocaleDateString()}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center",
                                app.revealed ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"
                            )}>
                                <User className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="font-medium text-slate-900">
                                    {app.revealed ? (app.candidate.full_name || 'Candidate Revealed') : 'Anonymous Candidate'}
                                </p>
                                <p className="text-xs text-slate-500">
                                    {app.revealed ? 'Contact details available' : 'Blind Profile'}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
                {applications.length === 0 && (
                    <p className="text-slate-500 text-center py-8">No applicants yet.</p>
                )}
            </div>

            {/* Detail View */}
            <div className="lg:col-span-2">
                {selectedApp ? (
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm sticky top-24 overflow-hidden">
                        {/* Header */}
                        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className={cn(
                                    "w-12 h-12 rounded-full flex items-center justify-center border-2",
                                    selectedApp.revealed
                                        ? "bg-blue-100 border-blue-200 text-blue-600"
                                        : "bg-slate-800 border-slate-700 text-slate-400"
                                )}>
                                    <User className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">
                                        {selectedApp.revealed ? (selectedApp.candidate.full_name || 'Candidate Details') : 'Blind Candidate Profile'}
                                    </h3>
                                    <div className="flex items-center gap-2 text-sm">
                                        {selectedApp.revealed ? (
                                            <span className="text-green-600 flex items-center gap-1 font-medium">
                                                <CheckCircle className="w-3 h-3" />
                                                Full Profile Unlocked
                                            </span>
                                        ) : (
                                            <span className="text-slate-500 flex items-center gap-1">
                                                <EyeOff className="w-3 h-3" />
                                                PII Hidden to Reduce Bias
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {!selectedApp.revealed ? (
                                <button
                                    onClick={() => handleReveal(selectedApp.id)}
                                    className="flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-all shadow-sm hover:shadow-md active:scale-95"
                                >
                                    <Eye className="w-4 h-4" />
                                    Reveal Identity
                                </button>
                            ) : (
                                <div className="px-4 py-2 bg-green-50 text-green-700 rounded-lg border border-green-200 text-sm font-medium flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4" />
                                    Shortlisted
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="p-8 md:p-10">
                            <div className="prose prose-slate prose-lg max-w-none">
                                <ReactMarkdown
                                    components={{
                                        h1: ({ node, ...props }) => <h1 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6" {...props} />,
                                        h2: ({ node, ...props }) => <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4 flex items-center gap-2" {...props} />,
                                        h3: ({ node, ...props }) => <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3" {...props} />,
                                        ul: ({ node, ...props }) => <ul className="list-disc list-outside ml-5 space-y-1 text-slate-600" {...props} />,
                                        li: ({ node, ...props }) => <li className="pl-1" {...props} />,
                                        p: ({ node, ...props }) => <p className="text-slate-600 leading-relaxed mb-4" {...props} />,
                                        strong: ({ node, ...props }) => <strong className="font-semibold text-slate-900" {...props} />,
                                    }}
                                >
                                    {selectedApp.blind_resume_markdown}
                                </ReactMarkdown>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="h-[60vh] flex flex-col items-center justify-center text-slate-400 p-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-slate-100">
                            <User className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">No Candidate Selected</h3>
                        <p className="text-slate-500">Select an applicant from the list to view their blind profile.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
