'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, CheckCircle, XCircle, Brain, Code, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AssessmentPage() {
    const [step, setStep] = useState<'select' | 'question' | 'result'>('select');
    const [skill, setSkill] = useState('');
    const [difficulty, setDifficulty] = useState('Medium');
    const [loading, setLoading] = useState(false);
    const [assessment, setAssessment] = useState<any>(null);
    const [answer, setAnswer] = useState('');
    const [result, setResult] = useState<any>(null);

    const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'SQL', 'System Design'];

    const startAssessment = async () => {
        if (!skill) return;
        setLoading(true);
        try {
            const res = await fetch('/api/assessments/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ skill, difficulty }),
            });
            const data = await res.json();
            if (data.error) throw new Error(data.error);
            setAssessment(data);
            setStep('question');
        } catch (error) {
            console.error(error);
            alert('Failed to start assessment');
        } finally {
            setLoading(false);
        }
    };

    const submitAnswer = async () => {
        if (!answer.trim()) return;
        setLoading(true);
        try {
            const res = await fetch('/api/assessments/evaluate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ assessmentId: assessment.id, answer }),
            });
            const data = await res.json();
            if (data.error) throw new Error(data.error);
            setResult(data);
            setStep('result');
        } catch (error) {
            console.error(error);
            alert('Failed to submit answer');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-white p-6">
            <div className="max-w-3xl mx-auto">
                <header className="mb-8 flex items-center gap-4">
                    <Link href="/dashboard/candidate" className="text-slate-400 hover:text-white transition-colors">
                        &larr; Back to Dashboard
                    </Link>
                    <h1 className="text-2xl font-bold">Skill Assessment</h1>
                </header>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
                    {step === 'select' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <Brain className="text-cyan-400" /> Select a Skill to Verify
                            </h2>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                                {skills.map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => setSkill(s)}
                                        className={`p-4 rounded-xl border text-left transition-all ${skill === s
                                            ? 'bg-cyan-500/20 border-cyan-500 text-white'
                                            : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                                            }`}
                                    >
                                        <span className="font-medium">{s}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="mb-8">
                                <label className="block text-sm text-slate-400 mb-2">Difficulty</label>
                                <div className="flex gap-4">
                                    {['Easy', 'Medium', 'Hard'].map((d) => (
                                        <button
                                            key={d}
                                            onClick={() => setDifficulty(d)}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${difficulty === d
                                                ? 'bg-white text-slate-900'
                                                : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                                }`}
                                        >
                                            {d}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={startAssessment}
                                disabled={!skill || loading}
                                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-bold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : 'Start Assessment'}
                            </button>
                        </motion.div>
                    )}

                    {step === 'question' && assessment && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <div className="mb-6">
                                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-bold rounded-full uppercase tracking-wider">
                                    {skill} • {difficulty}
                                </span>
                            </div>

                            <h3 className="text-lg font-medium text-slate-200 mb-6 leading-relaxed whitespace-pre-wrap">
                                {assessment.question}
                            </h3>

                            <div className="mb-6">
                                <label className="block text-sm text-slate-400 mb-2 flex items-center gap-2">
                                    <Code className="w-4 h-4" /> Your Solution
                                </label>
                                <textarea
                                    value={answer}
                                    onChange={(e) => setAnswer(e.target.value)}
                                    className="w-full h-64 bg-black/30 border border-white/10 rounded-xl p-4 font-mono text-sm text-slate-300 focus:outline-none focus:border-cyan-500/50 resize-none"
                                    placeholder="// Type your code or answer here..."
                                />
                            </div>

                            <button
                                onClick={submitAnswer}
                                disabled={!answer.trim() || loading}
                                className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : 'Submit Answer'}
                            </button>
                        </motion.div>
                    )}

                    {step === 'result' && result && (
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                            <div className="mb-6 flex justify-center">
                                {result.score >= 90 ? (
                                    <div className="relative">
                                        <div className="w-24 h-24 bg-yellow-500/20 rounded-full flex items-center justify-center border-2 border-yellow-500/50 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
                                            <span className="text-4xl">🏆</span>
                                        </div>
                                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                                            Expert
                                        </div>
                                    </div>
                                ) : result.score >= 80 ? (
                                    <div className="relative">
                                        <div className="w-24 h-24 bg-slate-300/20 rounded-full flex items-center justify-center border-2 border-slate-300/50 shadow-[0_0_30px_rgba(203,213,225,0.3)]">
                                            <span className="text-4xl">🥈</span>
                                        </div>
                                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-300 text-slate-900 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                                            Advanced
                                        </div>
                                    </div>
                                ) : result.score >= 70 ? (
                                    <div className="relative">
                                        <div className="w-24 h-24 bg-orange-700/20 rounded-full flex items-center justify-center border-2 border-orange-700/50 shadow-[0_0_30px_rgba(194,65,12,0.3)]">
                                            <span className="text-4xl">🥉</span>
                                        </div>
                                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-700 text-white text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                                            Intermediate
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center">
                                        <XCircle className="w-10 h-10 text-red-500" />
                                    </div>
                                )}
                            </div>

                            <h2 className="text-3xl font-bold mb-2">
                                {result.score >= 70 ? 'Assessment Passed!' : 'Keep Practicing'}
                            </h2>
                            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-8">
                                {result.score}/100
                            </div>

                            <div className="bg-white/5 rounded-xl p-6 text-left mb-8">
                                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Feedback</h4>
                                <p className="text-slate-300 leading-relaxed">
                                    {result.feedback}
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => {
                                        setStep('select');
                                        setAnswer('');
                                        setAssessment(null);
                                        setResult(null);
                                    }}
                                    className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl font-medium hover:bg-white/10 transition-colors"
                                >
                                    Try Another
                                </button>
                                <Link
                                    href="/dashboard/candidate"
                                    className="flex-1 py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors flex items-center justify-center"
                                >
                                    Dashboard
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
