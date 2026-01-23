'use client';

import React from 'react';
import { Users, Wrench, TriangleAlert, CircleCheck } from 'lucide-react';

export default function OperationsDashboard() {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
                { label: 'Active Technicians', value: '12', sub: '3 Pending', icon: Users, color: 'text-blue-500' },
                { label: 'Pending Repairs', value: '45', sub: '8 High Priority', icon: Wrench, color: 'text-yellow-500' },
                { label: 'Critical Alert', value: '2', sub: 'Requires Attention', icon: TriangleAlert, color: 'text-red-500' },
                { label: 'Today Resolved', value: '18', sub: '+5 from yesterday', icon: CircleCheck, color: 'text-green-500' },
            ].map((stat, idx) => (
                <div key={idx} className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-400">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                            <p className="text-xs text-gray-500 mt-1">{stat.sub}</p>
                        </div>
                        <div className={`rounded-full p-2 bg-white/5 ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
