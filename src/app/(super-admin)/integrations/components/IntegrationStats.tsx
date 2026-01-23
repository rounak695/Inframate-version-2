'use client';

import React from 'react';
import { Layers, Activity, AlertTriangle, Zap } from 'lucide-react';

interface IntegrationStatsProps {
    total: number;
    active: number;
    failed: number;
    custom: number;
}

export default function IntegrationStats({ total, active, failed, custom }: IntegrationStatsProps) {
    const stats = [
        {
            label: 'Total Integrations',
            value: total,
            icon: Layers,
            color: 'text-blue-500',
            bg: 'bg-blue-500/10'
        },
        {
            label: 'Active & Healthy',
            value: active,
            icon: Activity,
            color: 'text-green-500',
            bg: 'bg-green-500/10'
        },
        {
            label: 'Action Required',
            value: failed,
            icon: AlertTriangle,
            color: 'text-red-500',
            bg: 'bg-red-500/10'
        },
        {
            label: 'Custom Built',
            value: custom,
            icon: Zap,
            color: 'text-purple-500',
            bg: 'bg-purple-500/10'
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <div key={index} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                        </div>
                        <div className={`h-12 w-12 rounded-full flex items-center justify-center ${stat.bg}`}>
                            <stat.icon size={24} className={stat.color} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
