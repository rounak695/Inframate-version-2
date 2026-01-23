'use client';

import React from 'react';
import { IndianRupee, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RevenueMetrics() {
    const metrics = [
        { label: 'Monthly Revenue', value: '42.5L', trend: '+18.2% vs last month' },
        { label: 'Avg Revenue/Campus', value: '33,465', trend: '+12.5% vs last month' },
        { label: 'Annual Recurring', value: '5.1Cr', trend: '+24.8% vs last month' },
        { label: 'Cost Savings', value: '18.7L', trend: '+31.2% vs last month' },
    ];

    return (
        <div>
            <div className="mb-4 flex items-center gap-2">
                <div className="bg-green-100 p-1.5 rounded-full text-green-700">
                    <IndianRupee size={16} />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-foreground">Revenue Metrics</h3>
                    <p className="text-xs text-muted-foreground">Financial performance overview</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((metric, idx) => (
                    <div key={idx} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                        <p className="text-xs font-semibold text-muted-foreground mb-3">{metric.label}</p>
                        <div className="flex items-baseline gap-0.5">
                            <span className="text-lg font-bold text-foreground">₹</span>
                            <span className="text-3xl font-bold text-foreground">{metric.value}</span>
                        </div>
                        <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-green-600 bg-green-50 w-fit px-2 py-1 rounded">
                            <TrendingUp size={12} />
                            {metric.trend}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
