'use client';

import { BarChart3, TrendingUp, Users, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function AnalyticsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Analytics</h1>
                    <p className="text-slate-400">Insights into your hiring pipeline and performance.</p>
                </div>
                <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                    {['7 Days', '30 Days', '90 Days'].map((period, i) => (
                        <button
                            key={period}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${i === 1 ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                        >
                            {period}
                        </button>
                    ))}
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Applicants', value: '842', change: '+12%', trend: 'up', icon: Users, color: 'blue' },
                    { label: 'Shortlist Rate', value: '18%', change: '+2.4%', trend: 'up', icon: BarChart3, color: 'purple' },
                    { label: 'Time to Hire', value: '14d', change: '-3d', trend: 'down', icon: Clock, color: 'green' }, // Down is good for time
                    { label: 'Offer Acceptance', value: '92%', change: '+5%', trend: 'up', icon: TrendingUp, color: 'cyan' },
                ].map((stat) => (
                    <div key={stat.label} className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-2 rounded-lg bg-${stat.color}-500/20 text-${stat.color}-400`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-medium ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {stat.change}
                            </div>
                        </div>
                        <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                        <div className="text-sm text-slate-500">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Charts Placeholder */}
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="p-8 bg-white/5 border border-white/10 rounded-3xl min-h-[400px] flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                        <BarChart3 className="w-8 h-8 text-slate-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Hiring Funnel</h3>
                    <p className="text-slate-400 max-w-sm">
                        Detailed funnel visualization coming soon. Track candidates from application to offer.
                    </p>
                </div>
                <div className="p-8 bg-white/5 border border-white/10 rounded-3xl min-h-[400px] flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                        <TrendingUp className="w-8 h-8 text-slate-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Source Analytics</h3>
                    <p className="text-slate-400 max-w-sm">
                        See where your best candidates are coming from. LinkedIn, Indeed, or direct apply.
                    </p>
                </div>
            </div>
        </div>
    );
}
