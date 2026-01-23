'use client';

import React from 'react';
import { UserPlus, MoreHorizontal } from 'lucide-react';

const staff = [
    { id: 1, name: 'Rajesh Kumar', role: 'Electrician', status: 'Busy', tasks: 3, efficiency: '92%' },
    { id: 2, name: 'Suresh Menon', role: 'Plumber', status: 'Available', tasks: 0, efficiency: '88%' },
    { id: 3, name: 'Amit Singh', role: 'Carpenter', status: 'On Leave', tasks: 0, efficiency: '95%' },
    { id: 4, name: 'Vikram Malhotra', role: 'General', status: 'Busy', tasks: 5, efficiency: '90%' },
];

export default function AssignmentGrid() {
    return (
        <div className="rounded-xl border border-white/20 bg-white/5 backdrop-blur-md overflow-hidden">
            <div className="p-4 border-b border-white/10 flex justify-between items-center">
                <h3 className="font-semibold text-white">Staff Availability</h3>
                <button className="flex items-center gap-2 rounded-lg bg-teal-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-700">
                    <UserPlus size={16} />
                    Add Staff
                </button>
            </div>
            <table className="w-full text-left text-sm text-gray-400">
                <thead className="bg-white/5 uppercase text-xs font-semibold text-gray-300">
                    <tr>
                        <th className="px-6 py-3">Name</th>
                        <th className="px-6 py-3">Role</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Tasks</th>
                        <th className="px-6 py-3">Efficiency</th>
                        <th className="px-6 py-3 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                    {staff.map((member) => (
                        <tr key={member.id} className="hover:bg-white/5 transition-colors">
                            <td className="px-6 py-4 font-medium text-white">{member.name}</td>
                            <td className="px-6 py-4">{member.role}</td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${member.status === 'Available' ? 'bg-green-500/20 text-green-500' :
                                        member.status === 'Busy' ? 'bg-yellow-500/20 text-yellow-500' :
                                            'bg-gray-500/20 text-gray-500'
                                    }`}>
                                    {member.status}
                                </span>
                            </td>
                            <td className="px-6 py-4">{member.tasks}</td>
                            <td className="px-6 py-4">{member.efficiency}</td>
                            <td className="px-6 py-4 text-right">
                                <button className="p-1 hover:text-white"><MoreHorizontal size={16} /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
