'use client';

import React from 'react';
import { Users, Clock, Building2, Zap, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function KPICards() {
    const kpis = [
        {
            label: 'Total Active Users',
            value: '45,892',
            trend: '+12.5% from last week',
            trendPositive: true,
            icon: Users,
            iconColor: 'text-teal-600',
            bgColor: 'bg-teal-50',
            checkColor: 'bg-teal-500'
        },
        {
            label: 'System-Wide SLA',
            value: '94.2%',
            trend: '+2.1% from last week',
            trendPositive: true,
            icon: Clock,
            iconColor: 'text-emerald-600',
            bgColor: 'bg-emerald-50',
            checkColor: 'bg-emerald-500'
        },
        {
            label: 'Active Campuses',
            value: '127',
            trend: '+8 from last week',
            trendPositive: true,
            icon: Building2,
            iconColor: 'text-blue-600',
            bgColor: 'bg-blue-50',
            checkColor: 'bg-blue-500'
        },
        {
            label: 'API Response Time',
            value: '142ms',
            trend: '-18ms from last week',
            trendPositive: true, // Lower is better for latency, so this is visually positive
            icon: Zap,
            iconColor: 'text-indigo-600',
            bgColor: 'bg-indigo-50',
            checkColor: 'bg-indigo-500'
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpis.map((kpi, idx) => (
                <div key={idx} className="relative rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">

                    {/* Top Right Check Indicator */}
                    <div className="absolute top-4 right-4">
                        <div className={cn("h-5 w-5 rounded-full flex items-center justify-center text-white", kpi.checkColor)}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                    </div>

                    <div className="flex flex-col h-full justify-between">
                        <div className="flex items-center gap-3 mb-4">
                            <div className={cn("p-2 rounded-lg", kpi.bgColor, kpi.iconColor)}>
                                <kpi.icon size={20} />
                            </div>
                            <span className="text-sm font-semibold text-muted-foreground">{kpi.label}</span>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold text-foreground mb-2">{kpi.value}</h3>
                            <div className={cn("flex items-center gap-1.5 text-xs font-medium", kpi.trendPositive ? "text-green-600" : "text-red-500")}>
                                {kpi.trendPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                {kpi.trend}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
