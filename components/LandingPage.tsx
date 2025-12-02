'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { BeamsBackground } from '@/components/ui/beams-background';
import { AuthModal } from './AuthModal';
import { Shield, EyeOff, Target, BarChart3, Zap, Scale, Upload, Briefcase, Handshake, CheckCircle2, ArrowRight, Menu, X, Layers, FileText } from 'lucide-react';

export function LandingPage() {
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <BeamsBackground className="font-sans text-slate-200 selection:bg-cyan-500/30">
            <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-neutral-950/50 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
                        <Shield className="w-8 h-8 text-cyan-400" />
                        <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">BlindHire</span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</a>
                        <a href="#how-it-works" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">How it Works</a>
                        <a href="#pricing" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Pricing</a>
                        <button
                            onClick={() => setIsAuthOpen(true)}
                            className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-medium text-sm text-slate-200"
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => setIsAuthOpen(true)}
                            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 transition-all font-medium text-sm text-white shadow-lg shadow-cyan-500/20"
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden p-2 text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-40 bg-neutral-950 pt-24 px-6 md:hidden">
                    <div className="flex flex-col gap-6 text-lg">
                        <a href="#features" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
                        <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)}>How it Works</a>
                        <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
                        <button onClick={() => { setIsAuthOpen(true); setIsMobileMenuOpen(false); }} className="text-left text-cyan-400">Sign In</button>
                    </div>
                </div>
            )}

            {/* 1. HERO SECTION */}
            <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left z-10"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight text-white">
                            Hire Without Bias.
                            <br />
                            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                                Apply Without Fear.
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            AI removes names, gender, and colleges from resumes. Companies see skills only. Shortlist to reveal identity.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                            <button
                                onClick={() => setIsAuthOpen(true)}
                                className="px-8 py-4 rounded-full bg-white text-neutral-950 text-lg font-bold hover:bg-slate-200 transition-colors shadow-xl shadow-white/10"
                            >
                                Get Started Free
                            </button>
                            <button
                                onClick={() => setIsAuthOpen(true)}
                                className="px-8 py-4 rounded-full bg-neutral-900/50 backdrop-blur-lg border border-white/10 text-white text-lg font-semibold hover:bg-white/10 transition-colors"
                            >
                                Post Jobs Now
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block h-[600px]"
                    >
                        {/* Floating Resume Card */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="absolute left-0 top-10 w-[340px] bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-6 shadow-2xl z-20"
                        >
                            <div className="h-4 w-1/3 bg-white/10 rounded mb-6 animate-pulse" />
                            <div className="space-y-3 mb-8">
                                <div className="h-3 w-full bg-white/5 rounded" />
                                <div className="h-3 w-5/6 bg-white/5 rounded" />
                                <div className="h-3 w-4/6 bg-white/5 rounded" />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {['React', 'Node.js', 'TypeScript', 'System Design'].map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-md text-xs text-cyan-400 font-mono">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">
                                <Shield className="w-4 h-4 text-purple-400" />
                                <span>PII Removed by AI</span>
                            </div>
                        </motion.div>

                        {/* Job Board Preview */}
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
                            className="absolute right-0 bottom-20 w-[380px] bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-6 shadow-2xl z-10"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600" />
                                <div className="h-2 w-12 bg-white/10 rounded-full" />
                            </div>
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5">
                                        <div className="h-10 w-10 rounded-full bg-white/10" />
                                        <div className="flex-1">
                                            <div className="h-3 w-24 bg-white/10 rounded mb-2" />
                                            <div className="h-2 w-16 bg-white/5 rounded" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20"
                >
                    <ArrowRight className="w-6 h-6 rotate-90" />
                </motion.div>
            </section>

            {/* 2. FEATURES SECTION */}
            <section id="features" className="py-32 relative z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                            Features That <span className="text-cyan-400">Transform Hiring</span>
                        </h2>
                    </div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {[
                            { icon: <Shield className="w-8 h-8 text-cyan-400" />, title: "AI Resume Anonymization", desc: "Removes names, gender, colleges, PII instantly using Gemini 1.5 Flash." },
                            { icon: <CheckCircle2 className="w-8 h-8 text-purple-500" />, title: "Verified Skill Assessments", desc: "Candidates take technical quizzes. Scores are verified and displayed to companies." },
                            { icon: <Target className="w-8 h-8 text-cyan-400" />, title: "Mandatory Skills Enforcement", desc: "Jobs define non-negotiable skills. Applicants must match these to apply." },
                            { icon: <FileText className="w-8 h-8 text-purple-500" />, title: "Blind Resume Viewer", desc: "View anonymized markdown resumes. Reveal identity to download original PDF." },
                            { icon: <Layers className="w-8 h-8 text-cyan-400" />, title: "Smart Job Categories", desc: "One-click job posting with auto-populated skill requirements based on role." },
                            { icon: <Scale className="w-8 h-8 text-purple-500" />, title: "Fair Hiring Guaranteed", desc: "70% less bias in shortlisting. Focus on what matters: Skills." },
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                variants={fadeInUp}
                                className="group p-8 rounded-xl bg-neutral-900/50 backdrop-blur-sm border border-white/5 hover:border-cyan-500/30 hover:bg-neutral-800/50 transition-all duration-300"
                            >
                                <div className="mb-6 p-4 rounded-lg bg-white/5 w-fit group-hover:scale-110 transition-transform duration-300 border border-white/5">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* 3. HOW IT WORKS */}
            <section id="how-it-works" className="py-32 relative z-10 bg-neutral-900/20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">How BlindHire Works</h2>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden lg:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20" />

                        {[
                            { icon: <Upload className="w-6 h-6" />, title: "Upload Resume", desc: "Instant anonymization" },
                            { icon: <Briefcase className="w-6 h-6" />, title: "Apply to Jobs", desc: "Blind applications" },
                            { icon: <Handshake className="w-6 h-6" />, title: "Companies Shortlist", desc: "Reveal on selection" },
                        ].map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="relative flex flex-col items-center text-center"
                            >
                                <div className="w-24 h-24 rounded-full bg-neutral-950 border border-white/10 flex items-center justify-center mb-8 relative z-10 shadow-2xl">
                                    <div className="text-cyan-400">{step.icon}</div>
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-neutral-800 border border-white/10 flex items-center justify-center text-sm font-bold text-white">
                                        {i + 1}
                                    </div>
                                </div>
                                <div className="w-full p-8 rounded-xl bg-neutral-900/50 backdrop-blur-sm border border-white/5 hover:bg-neutral-800/50 transition-colors">
                                    <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                                    <p className="text-slate-400">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. SOCIAL PROOF */}
            <section className="py-32 relative z-10">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="flex flex-wrap justify-between gap-8 mb-20 text-center">
                        {[
                            { label: "Blind Resumes", value: "1000+" },
                            { label: "Companies", value: "50+" },
                            { label: "Bias Reduction", value: "70%" },
                        ].map((stat, i) => (
                            <div key={i} className="flex-1 min-w-[150px]">
                                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-cyan-400 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-xl bg-neutral-900/50 backdrop-blur-sm border border-white/5">
                            <div className="flex gap-1 mb-4 text-cyan-400">
                                {[1, 2, 3, 4, 5].map(i => <span key={i}>★</span>)}
                            </div>
                            <p className="text-lg text-slate-300 mb-6">"Finally got an interview based on my actual skills, not my background. The process was seamless."</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600" />
                                <div>
                                    <div className="font-bold text-white">Sarah J.</div>
                                    <div className="text-sm text-slate-500">Candidate</div>
                                </div>
                            </div>
                        </div>
                        <div className="p-8 rounded-xl bg-neutral-900/50 backdrop-blur-sm border border-white/5">
                            <div className="flex gap-1 mb-4 text-purple-500">
                                {[1, 2, 3, 4, 5].map(i => <span key={i}>★</span>)}
                            </div>
                            <p className="text-lg text-slate-300 mb-6">"The best blind hiring tool we've used. The quality of candidates we're seeing is incredible."</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500" />
                                <div>
                                    <div className="font-bold text-white">TechCorp Inc.</div>
                                    <div className="text-sm text-slate-500">HR Director</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. PRICING CTA */}
            <section id="pricing" className="py-32 relative z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ready to Hire Fairly?</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Candidate Plan */}
                        <div className="p-10 rounded-2xl bg-neutral-900/50 backdrop-blur-xl border border-white/5 hover:border-cyan-500/30 transition-all text-center group">
                            <h3 className="text-2xl font-bold mb-2 text-white">Candidate</h3>
                            <div className="text-4xl font-bold mb-6 text-white">Free Forever</div>
                            <ul className="space-y-4 mb-10 text-left max-w-xs mx-auto text-slate-300">
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-cyan-400" /> Unlimited Resume Uploads</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-cyan-400" /> AI Anonymization</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-cyan-400" /> Apply to Jobs</li>
                            </ul>
                            <button
                                onClick={() => setIsAuthOpen(true)}
                                className="w-full py-4 rounded-full bg-white text-neutral-950 font-bold hover:bg-slate-200 transition-all"
                            >
                                Get Started
                            </button>
                        </div>

                        {/* Company Plan */}
                        <div className="relative p-10 rounded-2xl bg-neutral-900 backdrop-blur-xl border border-purple-500/30 text-center group overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <h3 className="text-2xl font-bold mb-2 text-white">Company</h3>
                            <div className="text-4xl font-bold mb-6 text-white">
                                <span className="text-2xl align-top opacity-60">$</span>29<span className="text-lg font-normal opacity-60">/mo</span>
                            </div>
                            <ul className="space-y-4 mb-10 text-left max-w-xs mx-auto text-slate-300">
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-purple-400" /> Post Unlimited Jobs</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-purple-400" /> Advanced Analytics</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-purple-400" /> Priority Support</li>
                            </ul>
                            <button
                                onClick={() => setIsAuthOpen(true)}
                                className="w-full py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 font-bold text-white shadow-lg shadow-purple-500/20 hover:scale-105 transition-transform"
                            >
                                Start Free Trial
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. FOOTER */}
            <footer className="py-12 border-t border-white/5 bg-neutral-950/80 backdrop-blur-xl relative z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-2">
                            <div className="flex items-center gap-2 font-bold text-2xl tracking-tight mb-4">
                                <Shield className="w-6 h-6 text-cyan-400" />
                                <span className="text-white">BlindHire</span>
                            </div>
                            <p className="text-slate-400 max-w-sm">
                                Revolutionizing recruitment by removing bias at the source. We believe in skills over background.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-white">Product</h4>
                            <ul className="space-y-2 text-slate-400">
                                <li><a href="#features" className="hover:text-cyan-400">Features</a></li>
                                <li><a href="#pricing" className="hover:text-cyan-400">Pricing</a></li>
                                <li><a href="#" className="hover:text-cyan-400">Success Stories</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-white">Company</h4>
                            <ul className="space-y-2 text-slate-400">
                                <li><a href="#" className="hover:text-cyan-400">About Us</a></li>
                                <li><a href="#" className="hover:text-cyan-400">Blog</a></li>
                                <li><a href="#" className="hover:text-cyan-400">Careers</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
                        <div>© 2025 BlindHire. All rights reserved.</div>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-white">Privacy Policy</a>
                            <a href="#" className="hover:text-white">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        </BeamsBackground>
    );
}
