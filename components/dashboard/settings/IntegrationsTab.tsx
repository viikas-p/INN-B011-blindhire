'use client';

import { CheckCircle2, XCircle, Link as LinkIcon } from 'lucide-react';

interface IntegrationsTabProps {
    settings: any;
    onChange: (field: string, value: any) => void;
}

export function IntegrationsTab({ settings, onChange }: IntegrationsTabProps) {
    return (
        <div className="space-y-6">
            {/* Slack */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#4A154B] rounded-xl flex items-center justify-center">
                            <img src="https://cdn.iconscout.com/icon/free/png-256/free-slack-logo-icon-download-in-svg-png-gif-file-formats--social-media-company-brand-vol-6-pack-logos-icons-2945131.png?f=webp&w=256" alt="Slack" className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white">Slack</h3>
                            <p className="text-sm text-slate-400">Receive applicant updates in your channel.</p>
                        </div>
                    </div>
                    {settings.integrations_slack_webhook ? (
                        <span className="flex items-center gap-1 text-green-400 text-xs font-bold bg-green-500/10 px-2 py-1 rounded-full border border-green-500/20">
                            <CheckCircle2 className="w-3 h-3" /> Connected
                        </span>
                    ) : (
                        <button className="px-4 py-2 bg-white text-slate-900 text-sm font-bold rounded-lg hover:bg-slate-100 transition-colors">
                            Connect
                        </button>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Webhook URL</label>
                    <input
                        type="text"
                        value={settings.integrations_slack_webhook || ''}
                        onChange={(e) => onChange('integrations_slack_webhook', e.target.value)}
                        placeholder="https://hooks.slack.com/services/..."
                        className="w-full px-4 py-2 bg-black/20 border border-white/10 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-cyan-500/50 transition-all font-mono"
                    />
                </div>
            </div>

            {/* LinkedIn */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl opacity-75">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#0077B5] rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-2xl">in</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white">LinkedIn</h3>
                            <p className="text-sm text-slate-400">Auto-post jobs to your company page.</p>
                        </div>
                    </div>
                    <button disabled className="px-4 py-2 bg-white/10 text-slate-400 text-sm font-bold rounded-lg cursor-not-allowed">
                        Coming Soon
                    </button>
                </div>
            </div>
        </div>
    );
}
