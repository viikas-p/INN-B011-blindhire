import { Sparkles } from 'lucide-react';

interface SkillsListProps {
    skills: string[];
}

export function SkillsList({ skills }: SkillsListProps) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 h-fit sticky top-6 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <h3 className="font-semibold text-slate-900">Identified Skills</h3>
            </div>
            <div className="p-4">
                <div className="flex flex-wrap gap-2">
                    {skills.length > 0 ? (
                        skills.map((skill, index) => (
                            <span
                                key={index}
                                className="px-3 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-full shadow-sm hover:border-blue-300 hover:text-blue-700 transition-colors cursor-default"
                            >
                                {skill}
                            </span>
                        ))
                    ) : (
                        <p className="text-sm text-slate-500 italic">No skills extracted yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
