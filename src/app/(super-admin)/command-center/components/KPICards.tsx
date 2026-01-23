'use client';

import React from 'react';
import { Users, Clock, Building2, Zap, TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPIItem {
    label: string;
    value: string;
    trend: string;
    trendPositive: boolean;
    iconName: string;
    iconColor: string;
    bgColor: string;
    checkColor: string;
}

interface KPICardsProps {
    data: KPIItem[];
}

const ICON_MAP: Record<string, LucideIcon> = {
    'Users': Users,
    'Clock': Clock,
    'Building2': Building2,
    'Zap': Zap
};

export default function KPICards({ data }: KPICardsProps) {
    if (!data) return null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.map((kpi, idx) => {
                const IconComponent = ICON_MAP[kpi.iconName] || Users;
                return (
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
                                    <IconComponent size={20} />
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
                );
            })}
        </div>
    );
}
