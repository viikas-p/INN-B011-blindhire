'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Shield, Download, Trash2, AlertTriangle, Loader2 } from 'lucide-react';

interface PrivacyTabProps {
    settings: any;
    onChange: (field: string, value: any) => void;
}

export function PrivacyTab({ settings, onChange }: PrivacyTabProps) {
    const [exporting, setExporting] = useState(false);
    const supabase = createClient();

    const handleExport = async () => {
        setExporting(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // Fetch Jobs
            const { data: jobs, error } = await supabase
                .from('jobs')
                .select('*')
                .eq('company_id', user.id);

            if (error) throw error;

            if (!jobs || jobs.length === 0) {
                alert('No company data found to export.');
                setExporting(false);
                return;
            }

            // Generate CSV
            const headers = ['Job ID', 'Title', 'Status', 'Location', 'Created At'];
            const csvContent = [
                headers.join(','),
                ...jobs.map(job => [
                    job.id,
                    `"${job.title}"`,
                    'Active', // Placeholder for status if not in DB
                    `"${job.location}"`,
                    job.created_at
                ].join(','))
            ].join('\n');

            // Download File
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `company_data_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            alert('Export started successfully!');
        } catch (error) {
            console.error('Export failed:', error);
            alert('Failed to export data.');
        } finally {
            setExporting(false);
        }
    };
    return (
        <div className="space-y-8">
            {/* Data Retention */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-400" /> Data Retention
                </h3>
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                        Automatically delete applicant data after:
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                        {[30, 90, 365].map((days) => (
                            <button
                                key={days}
                                onClick={() => onChange('privacy_retention_days', days)}
                                className={`py-3 rounded-xl border text-sm font-medium transition-all ${settings.privacy_retention_days === days
                                    ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400'
                                    : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                                    }`}
                            >
                                {days} Days
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Data Export */}
            <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Download className="w-5 h-5 text-blue-400" /> Data Export
                </h3>
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-white font-medium">Download all company data</p>
                        <p className="text-sm text-slate-400">Includes jobs and applicant summaries in CSV format.</p>
                    </div>
                    <button
                        onClick={handleExport}
                        disabled={exporting}
                        className="px-4 py-2 bg-white/5 border border-white/10 text-white rounded-lg hover:bg-white/10 transition-colors text-sm font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {exporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        {exporting ? 'Exporting...' : 'Export CSV'}
                    </button>
                </div>
            </div>

            {/* Danger Zone */}
            <div className="space-y-4 pt-4 border-t border-white/10">
                <h3 className="text-lg font-bold text-red-400 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" /> Danger Zone
                </h3>
                <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-white font-medium">Delete Company Account</p>
                        <p className="text-sm text-slate-400">Permanently remove all data. This action cannot be undone.</p>
                    </div>
                    <button className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors text-sm font-medium flex items-center gap-2">
                        <Trash2 className="w-4 h-4" /> Delete Account
                    </button>
                </div>
            </div>
        </div>
    );
}
