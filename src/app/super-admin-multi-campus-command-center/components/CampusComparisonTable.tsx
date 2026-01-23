'use client';

import React from 'react';
import { Building2, TrendingUp, TrendingDown, Minus, Star, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CampusComparisonTable() {
    const campuses = [
        {
            id: 1, name: 'VIT Vellore', location: 'Vellore, Tamil Nadu',
            issues: '1,432', active: '103 active', trend: 'down',
            resolution: 92.8, time: 23.6, rating: 4.4, cost: '980', sla: '91.5%', slaStatus: 'warning'
        },
        {
            id: 2, name: 'IIT Bangalore', location: 'Bangalore, Karnataka',
            issues: '1,356', active: '38 active', trend: 'up',
            resolution: 97.2, time: 16.8, rating: 4.8, cost: '780', sla: '98.5%', slaStatus: 'good'
        },
        {
            id: 3, name: 'IIT Delhi', location: 'New Delhi, India',
            issues: '1,247', active: '43 active', trend: 'up',
            resolution: 96.5, time: 18.2, rating: 4.7, cost: '850', sla: '97.8%', slaStatus: 'good'
        },
        {
            id: 4, name: 'IIT Mumbai', location: 'Mumbai, Maharashtra',
            issues: '1,189', active: '62 active', trend: 'flat',
            resolution: 94.8, time: 20.5, rating: 4.6, cost: '920', sla: '95.2%', slaStatus: 'good'
        },
        {
            id: 5, name: 'BITS Pilani', location: 'Pilani, Rajasthan',
            issues: '1,145', active: '46 active', trend: 'up',
            resolution: 96.0, time: 17.5, rating: 4.7, cost: '800', sla: '97.1%', slaStatus: 'good'
        },
        {
            id: 6, name: 'IIT Madras', location: 'Chennai, Tamil Nadu',
            issues: '1,098', active: '71 active', trend: 'down',
            resolution: 93.5, time: 22.1, rating: 4.5, cost: '950', sla: '92.8%', slaStatus: 'warning'
        },
        {
            id: 7, name: 'NIT Warangal', location: 'Warangal, Telangana',
            issues: '923', active: '53 active', trend: 'flat',
            resolution: 94.3, time: 21.0, rating: 4.5, cost: '890', sla: '94.7%', slaStatus: 'warning'
        },
        {
            id: 8, name: 'NIT Trichy', location: 'Tiruchirappalli, Tamil Nadu',
            issues: '876', active: '43 active', trend: 'up',
            resolution: 95.1, time: 19.3, rating: 4.6, cost: '820', sla: '96.2%', slaStatus: 'good'
        },
    ];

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
                {campuses.map((campus) => (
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
