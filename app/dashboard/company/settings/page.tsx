'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Save, Settings as SettingsIcon, Check } from 'lucide-react';
import { GeneralTab } from '@/components/dashboard/settings/GeneralTab';
import { NotificationsTab } from '@/components/dashboard/settings/NotificationsTab';
import { IntegrationsTab } from '@/components/dashboard/settings/IntegrationsTab';
import { PrivacyTab } from '@/components/dashboard/settings/PrivacyTab';

export default function SettingsPage() {
    const supabase = createClient();
    const [activeTab, setActiveTab] = useState('general');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [settings, setSettings] = useState<any>({});

    useEffect(() => {
        const fetchSettings = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // Use maybeSingle to avoid 406 error when no settings exist
            let { data, error } = await supabase
                .from('settings')
                .select('*')
                .eq('user_id', user.id)
                .maybeSingle();

            if (!data) {
                // Settings don't exist, create default safely handling race conditions
                const { error: insertError } = await supabase
                    .from('settings')
                    .upsert({ user_id: user.id }, { onConflict: 'user_id', ignoreDuplicates: true });

                if (insertError) {
                    console.error('Error creating settings:', insertError);
                }

                // Fetch again to get the created (or existing) row
                const { data: newData } = await supabase
                    .from('settings')
                    .select('*')
                    .eq('user_id', user.id)
                    .single();

                data = newData;
            }

            setSettings(data || {});
            setLoading(false);
        };

        fetchSettings();
    }, []);

    const handleChange = (field: string, value: any) => {
        setSettings((prev: any) => ({ ...prev, [field]: value }));
        setSaved(false); // Reset saved state on change
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { error } = await supabase
                .from('settings')
                .update(settings)
                .eq('user_id', user.id);

            if (error) throw error;

            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (error) {
            console.error('Error saving settings:', error);
            alert('Failed to save settings.');
        } finally {
            setSaving(false);
        }
    };

    const tabs = [
        { id: 'general', label: 'General' },
        { id: 'notifications', label: 'Notifications' },
        { id: 'integrations', label: 'Integrations' },
        { id: 'privacy', label: 'Privacy & Security' },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <SettingsIcon className="w-8 h-8 text-slate-400" /> Settings
                    </h1>
                    <p className="text-slate-400">Manage your company preferences and integrations.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={async () => {
                            await supabase.auth.signOut();
                            window.location.href = '/';
                        }}
                        className="px-4 py-3 text-slate-400 hover:text-white font-medium transition-colors"
                    >
                        Sign Out
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={saving || saved}
                        className={`flex items-center gap-2 px-6 py-3 font-bold rounded-xl transition-all active:scale-[0.98] disabled:opacity-50 ${saved
                            ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                            : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/25'
                            }`}
                    >
                        {saving ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : saved ? (
                            <Check className="w-5 h-5" />
                        ) : (
                            <Save className="w-5 h-5" />
                        )}
                        {saving ? 'Saving...' : saved ? 'Saved' : 'Save Changes'}
                    </button>
                </div>
            </div>

            <div className="bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden">
                {/* Tabs Header */}
                <div className="flex border-b border-white/10 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-8 py-4 text-sm font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === tab.id
                                ? 'border-cyan-500 text-cyan-400 bg-cyan-500/5'
                                : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {activeTab === 'general' && <GeneralTab settings={settings} onChange={handleChange} />}
                            {activeTab === 'notifications' && <NotificationsTab settings={settings} onChange={handleChange} />}
                            {activeTab === 'integrations' && <IntegrationsTab settings={settings} onChange={handleChange} />}
                            {activeTab === 'privacy' && <PrivacyTab settings={settings} onChange={handleChange} />}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
