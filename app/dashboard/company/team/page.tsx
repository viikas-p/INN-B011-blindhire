'use client';

import { useState } from 'react';
import { Mail, Plus, Trash2, User, Shield } from 'lucide-react';

export default function TeamPage() {
    const [members, setMembers] = useState([
        { id: 1, name: 'Sarah Connor', email: 'sarah@techcorp.com', role: 'Admin', status: 'Active' },
        { id: 2, name: 'John Doe', email: 'john@techcorp.com', role: 'Recruiter', status: 'Active' },
        { id: 3, name: 'Jane Smith', email: 'jane@techcorp.com', role: 'Viewer', status: 'Pending' },
    ]);

    const handleInvite = () => {
        const email = prompt('Enter email address to invite:');
        if (email) {
            setMembers([...members, {
                id: Date.now(),
                name: 'Invited User',
                email,
                role: 'Recruiter',
                status: 'Pending'
            }]);
            alert(`Invitation sent to ${email}`);
        }
    };

    const handleRemove = (id: number) => {
        if (confirm('Are you sure you want to remove this member?')) {
            setMembers(members.filter(m => m.id !== id));
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Team Members</h1>
                    <p className="text-slate-400">Manage access and roles for your hiring team.</p>
                </div>
                <button
                    onClick={handleInvite}
                    className="flex items-center gap-2 px-6 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors"
                >
                    <Plus className="w-5 h-5" /> Invite Member
                </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-white/5 text-slate-400 text-xs uppercase font-semibold">
                        <tr>
                            <th className="px-6 py-4">Member</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {members.map((member) => (
                            <tr key={member.id} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center text-cyan-400 font-bold">
                                            {member.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-medium text-white">{member.name}</div>
                                            <div className="text-sm text-slate-500">{member.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="flex items-center gap-2 text-sm text-slate-300">
                                        <Shield className="w-4 h-4 text-slate-500" /> {member.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${member.status === 'Active'
                                            ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                            : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                        }`}>
                                        {member.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={() => handleRemove(member.id)}
                                        className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
