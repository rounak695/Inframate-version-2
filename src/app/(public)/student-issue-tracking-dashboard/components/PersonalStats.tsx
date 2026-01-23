'use client';

import React from 'react';
import { HelpCircle, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PersonalStats() {
    const stats = [
        { label: 'Total Issues', value: '12', icon: HelpCircle, color: 'text-foreground', bg: 'bg-muted' },
        { label: 'In Progress', value: '2', icon: Clock, color: 'text-warning', bg: 'bg-warning/10' },
        { label: 'Resolved', value: '9', icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10' },
        { label: 'Pending Action', value: '1', icon: AlertCircle, color: 'text-destructive', bg: 'bg-destructive/10' },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, idx) => (
                <div key={idx} className="rounded-xl border border-border bg-card p-4 shadow-warm-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className={cn("p-2 rounded-lg", stat.bg, stat.color)}>
                            <stat.icon size={18} />
                        </div>
                        <span className="text-xs font-bold text-muted-foreground">{stat.label}</span>
                    </div>
                    <div className="text-2xl font-bold text-foreground pl-1">{stat.value}</div>
                </div>
            ))}
        </div>
    );
}
