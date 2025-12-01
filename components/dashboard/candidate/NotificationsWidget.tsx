'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Bell, Check } from 'lucide-react';

export function NotificationsWidget() {
    const [notifications, setNotifications] = useState<any[]>([]);
    const supabase = createClient();

    useEffect(() => {
        const fetchNotifications = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data } = await supabase
                .from('candidate_notifications')
                .select('*')
                .eq('candidate_id', user.id)
                .order('created_at', { ascending: false })
                .limit(3);

            if (data) setNotifications(data);
        };

        fetchNotifications();
    }, [supabase]);

    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                    <Bell className="w-4 h-4 text-cyan-400" /> Notifications
                </h3>
            </div>
            <div className="space-y-4">
                {notifications.length === 0 ? (
                    <p className="text-sm text-slate-500">No new notifications.</p>
                ) : (
                    notifications.map(notif => (
                        <div key={notif.id} className="flex gap-3 items-start">
                            <div className="w-2 h-2 rounded-full bg-cyan-500 mt-2 shrink-0" />
                            <div>
                                <p className="text-sm text-slate-300">{notif.title}</p>
                                <p className="text-xs text-slate-500 mt-1">{new Date(notif.created_at).toLocaleDateString()}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
