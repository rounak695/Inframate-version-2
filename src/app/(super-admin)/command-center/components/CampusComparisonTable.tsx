'use client';

import React from 'react';
import { Building2, TrendingUp, TrendingDown, Minus, Star, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CampusData {
    id: number;
    name: string;
    location: string;
    issues: string;
    active: string;
    trend: string;
    resolution: number;
    time: number;
    rating: number;
    cost: string;
    sla: string;
    slaStatus: string;
}

interface CampusComparisonTableProps {
    data: CampusData[];
}

export default function CampusComparisonTable({ data }: CampusComparisonTableProps) {
    if (!data) return null;

    const TrendIcon = ({ type }: { type: string }) => {
        if (type === 'up') return <TrendingUp size={14} className="text-green-500" />;
        if (type === 'down') return <TrendingDown size={14} className="text-red-500" />;
        return <Minus size={14} className="text-gray-400" />;
    };

    return (
        <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 border-b border-border bg-muted/30 p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <div className="col-span-3 flex items-center gap-1 cursor-pointer hover:text-foreground">Campus <ChevronDown size={12} /></div>
                <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-foreground">Issues <ChevronDown size={12} /></div>
                <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-foreground">Resolution Rate <ChevronDown size={12} /></div>
                <div className="col-span-1 flex items-center gap-1 cursor-pointer hover:text-foreground">Avg Time (hrs) <ChevronDown size={12} /></div>
                <div className="col-span-1 flex items-center gap-1 cursor-pointer hover:text-foreground">Satisfaction <ChevronDown size={12} /></div>
                <div className="col-span-1 flex items-center gap-1 cursor-pointer hover:text-foreground">Cost/Issue <ChevronDown size={12} /></div>
                <div className="col-span-2 flex items-center justify-end gap-1 cursor-pointer hover:text-foreground">SLA <ChevronDown size={12} /></div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-border">
                {data.map((campus) => (
                    <div key={campus.id} className="grid grid-cols-12 gap-4 p-4 hover:bg-muted/20 transition-colors items-center">

                        {/* Campus Info */}
                        <div className="col-span-3 flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-teal-50 flex items-center justify-center text-teal-700 flex-shrink-0">
                                <Building2 size={20} />
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-sm font-bold text-foreground truncate">{campus.name}</h4>
                                <p className="text-xs text-muted-foreground truncate">{campus.location}</p>
                            </div>
                        </div>

                        {/* Issues */}
                        <div className="col-span-2">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-foreground">{campus.issues}</span>
                                <TrendIcon type={campus.trend} />
                            </div>
                            <p className="text-[10px] text-muted-foreground">{campus.active}</p>
                        </div>

                        {/* Resolution Rate */}
                        <div className="col-span-2">
                            <div className="flex items-center gap-3">
                                <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                                    <div
                                        className="h-full rounded-full bg-emerald-500"
                                        style={{ width: `${campus.resolution}%` }}
                                    ></div>
                                </div>
                                <span className="text-xs font-bold text-foreground w-8 text-right">{campus.resolution}%</span>
                            </div>
                        </div>

                        {/* Avg Time */}
                        <div className="col-span-1">
                            <span className="text-sm font-medium text-foreground">{campus.time}</span>
                        </div>

                        {/* Satisfaction */}
                        <div className="col-span-1 flex items-center gap-1.5">
                            <Star size={14} className="text-orange-400 fill-orange-400" />
                            <span className="text-sm font-bold text-foreground">{campus.rating}</span>
                        </div>

                        {/* Cost/Issue */}
                        <div className="col-span-1">
                            <span className="text-sm font-medium text-foreground">₹{campus.cost}</span>
                        </div>

                        {/* SLA */}
                        <div className="col-span-2 flex justify-end">
                            <span className={cn(
                                "font-bold text-sm",
                                campus.slaStatus === 'good' ? "text-emerald-600" : "text-amber-600"
                            )}>
                                {campus.sla}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
