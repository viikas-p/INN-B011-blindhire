'use client';

import { Globe, DollarSign, Calendar, Clock } from 'lucide-react';

interface GeneralTabProps {
    settings: any;
    onChange: (field: string, value: any) => void;
}

export function GeneralTab({ settings, onChange }: GeneralTabProps) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-cyan-400" /> Timezone
                    </label>
                    <select
                        value={settings.timezone || 'UTC'}
                        onChange={(e) => onChange('timezone', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all appearance-none"
                    >
                        <option value="UTC" className="bg-neutral-900">UTC (Universal Time)</option>
                        <option value="PST" className="bg-neutral-900">PST (Pacific Standard Time)</option>
                        <option value="EST" className="bg-neutral-900">EST (Eastern Standard Time)</option>
                        <option value="IST" className="bg-neutral-900">IST (Indian Standard Time)</option>
                        <option value="CET" className="bg-neutral-900">CET (Central European Time)</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-green-400" /> Currency Format
                    </label>
                    <select
                        value={settings.currency || 'USD'}
                        onChange={(e) => onChange('currency', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all appearance-none"
                    >
                        <option value="USD" className="bg-neutral-900">USD ($)</option>
                        <option value="EUR" className="bg-neutral-900">EUR (€)</option>
                        <option value="GBP" className="bg-neutral-900">GBP (£)</option>
                        <option value="INR" className="bg-neutral-900">INR (₹)</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-purple-400" /> Date Format
                    </label>
                    <select
                        value={settings.date_format || 'MM/DD/YYYY'}
                        onChange={(e) => onChange('date_format', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all appearance-none"
                    >
                        <option value="MM/DD/YYYY" className="bg-neutral-900">MM/DD/YYYY</option>
                        <option value="DD/MM/YYYY" className="bg-neutral-900">DD/MM/YYYY</option>
                        <option value="YYYY-MM-DD" className="bg-neutral-900">YYYY-MM-DD</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-blue-400" /> Language
                    </label>
                    <select
                        value={settings.language || 'English'}
                        onChange={(e) => onChange('language', e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all appearance-none"
                    >
                        <option value="English" className="bg-neutral-900">English</option>
                        <option value="Spanish" className="bg-neutral-900">Español</option>
                        <option value="French" className="bg-neutral-900">Français</option>
                        <option value="Hindi" className="bg-neutral-900">Hindi</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
