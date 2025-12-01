'use client';

import { useState } from 'react';
import { Bell, Mail, Smartphone, ArrowRight, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AlertsStepProps {
    data: any;
    onUpdate: (data: any) => void;
    onComplete: () => void;
}

export function AlertsStep({ data, onUpdate, onComplete }: AlertsStepProps) {
    const [alerts, setAlerts] = useState({
        email: true,
        push: false,
        frequency: 'daily'
    });

    const handleComplete = () => {
        onUpdate({ job_alerts: alerts });
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#06b6d4', '#3b82f6', '#ffffff']
        });
        setTimeout(onComplete, 1000);
    };

    return (
        <div className="max-w-xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Stay in the loop</h2>
                <p className="text-slate-400">Get notified when relevant jobs are posted.</p>
            </div>

            <div className="space-y-4 mb-8">
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-white font-medium">Email Alerts</h3>
                            <p className="text-xs text-slate-400">Get a digest of new jobs.</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={alerts.email}
                            onChange={(e) => setAlerts({ ...alerts, email: e.target.checked })}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                    </label>
                </div>

                {alerts.email && (
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={() => setAlerts({ ...alerts, frequency: 'daily' })}
                            className={`p-3 rounded-xl border text-sm font-medium transition-all ${alerts.frequency === 'daily'
                                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                                    : 'bg-white/5 border-white/10 text-slate-400'
                                }`}
                        >
                            Daily Digest
                        </button>
                        <button
                            onClick={() => setAlerts({ ...alerts, frequency: 'weekly' })}
                            className={`p-3 rounded-xl border text-sm font-medium transition-all ${alerts.frequency === 'weekly'
                                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                                    : 'bg-white/5 border-white/10 text-slate-400'
                                }`}
                        >
                            Weekly Summary
                        </button>
                    </div>
                )}

                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">
                            <Smartphone className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-white font-medium">Push Notifications</h3>
                            <p className="text-xs text-slate-400">Instant alerts for new matches.</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={alerts.push}
                            onChange={(e) => setAlerts({ ...alerts, push: e.target.checked })}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                    </label>
                </div>
            </div>

            <button
                onClick={handleComplete}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
                Finish Setup <CheckCircle2 className="w-5 h-5" />
            </button>
        </div>
    );
}
