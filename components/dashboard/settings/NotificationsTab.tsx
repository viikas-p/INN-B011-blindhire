'use client';

import { Mail, Bell, MessageSquare, Smartphone } from 'lucide-react';

interface NotificationsTabProps {
    settings: any;
    onChange: (field: string, value: any) => void;
}

export function NotificationsTab({ settings, onChange }: NotificationsTabProps) {
    const Toggle = ({ label, icon: Icon, field, color }: any) => (
        <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:border-white/20 transition-all">
            <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg bg-${color}-500/20 text-${color}-400`}>
                    <Icon className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-white font-medium">{label}</h3>
                    <p className="text-xs text-slate-400">Receive updates via {label.toLowerCase()}</p>
                </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
                <input
                    type="checkbox"
                    checked={settings[field] || false}
                    onChange={(e) => onChange(field, e.target.checked)}
                    className="sr-only peer"
                />
                <div className="w-11 h-6 bg-white/10 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
            </label>
        </div>
    );

    return (
        <div className="space-y-4">
            <Toggle label="Email Notifications" icon={Mail} field="notifications_email" color="blue" />
            <Toggle label="In-App Notifications" icon={Bell} field="notifications_in_app" color="yellow" />
            <Toggle label="Slack Notifications" icon={MessageSquare} field="notifications_slack" color="purple" />
            <Toggle label="SMS Alerts" icon={Smartphone} field="notifications_sms" color="green" />

            <div className="mt-8 pt-6 border-t border-white/10">
                <button className="text-sm text-cyan-400 hover:text-cyan-300 font-medium">
                    Send Test Notification
                </button>
            </div>
        </div>
    );
}
