'use client';

import { CheckCircle2, CreditCard } from 'lucide-react';

export default function BillingPage() {
    const plans = [
        {
            name: 'Starter',
            price: '$0',
            period: '/month',
            description: 'Perfect for small teams hiring occasionally.',
            features: ['1 Active Job Post', 'Basic Blind Screening', 'Email Support', '1 Team Member'],
            current: true,
            buttonText: 'Current Plan'
        },
        {
            name: 'Pro',
            price: '$99',
            period: '/month',
            description: 'For growing companies hiring regularly.',
            features: ['Unlimited Job Posts', 'Advanced Analytics', 'Priority Support', '5 Team Members', 'Custom Branding'],
            current: false,
            buttonText: 'Upgrade to Pro',
            popular: true
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            period: '',
            description: 'For large organizations with specific needs.',
            features: ['Unlimited Everything', 'Dedicated Account Manager', 'SSO & Security', 'API Access', 'Custom Integrations'],
            current: false,
            buttonText: 'Contact Sales'
        }
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Billing & Plans</h1>
                <p className="text-slate-400">Manage your subscription and payment methods.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`relative p-8 rounded-3xl border ${plan.popular
                                ? 'bg-gradient-to-b from-cyan-900/20 to-neutral-900 border-cyan-500/50 shadow-2xl shadow-cyan-900/20'
                                : 'bg-white/5 border-white/10'
                            }`}
                    >
                        {plan.popular && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-cyan-500 text-white text-xs font-bold rounded-full uppercase tracking-wide">
                                Most Popular
                            </div>
                        )}
                        <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                        <div className="flex items-baseline gap-1 mb-4">
                            <span className="text-4xl font-bold text-white">{plan.price}</span>
                            <span className="text-slate-500">{plan.period}</span>
                        </div>
                        <p className="text-slate-400 text-sm mb-8 h-10">{plan.description}</p>

                        <button
                            className={`w-full py-3 rounded-xl font-bold mb-8 transition-all ${plan.current
                                    ? 'bg-white/10 text-slate-300 cursor-default'
                                    : plan.popular
                                        ? 'bg-cyan-500 hover:bg-cyan-400 text-white shadow-lg shadow-cyan-500/25'
                                        : 'bg-white text-slate-900 hover:bg-slate-100'
                                }`}
                        >
                            {plan.buttonText}
                        </button>

                        <ul className="space-y-4">
                            {plan.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                                    <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mt-8">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">Payment Method</h3>
                    <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">Update</button>
                </div>
                <div className="flex items-center gap-4 p-4 bg-black/20 rounded-xl border border-white/5">
                    <div className="w-12 h-8 bg-white rounded flex items-center justify-center">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-5" />
                    </div>
                    <div>
                        <p className="text-white font-medium">•••• •••• •••• 4242</p>
                        <p className="text-xs text-slate-500">Expires 12/28</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
