'use client';

import React from 'react';
import { Clock, CheckCircle2, ShieldCheck, Zap, Wifi, Droplets, Wind, Armchair, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SLAInfoSidebar() {
    const slaItems = [
        { icon: ShieldCheck, label: 'Safety & Security', time: '2h', color: 'text-teal-600' },
        { icon: Wifi, label: 'Network & IT', time: '3h', color: 'text-blue-600' },
        { icon: Zap, label: 'Electrical Issues', time: '4h', color: 'text-orange-600' },
        { icon: Wind, label: 'HVAC & Ventilation', time: '6h', color: 'text-cyan-600' },
        { icon: Droplets, label: 'Plumbing & Water', time: '8h', color: 'text-blue-500' },
        { icon: Armchair, label: 'Furniture & Fixtures', time: '48h', color: 'text-indigo-600' },
    ];

    const recentSubmissions = [
        { id: 'ISS-2481', title: 'Broken AC in Lab 204', time: '2 hours ago', status: 'Assigned', statusColor: 'bg-blue-50 text-blue-600' },
        { id: 'ISS-2398', title: 'Leaking tap in Washroom', time: '5 hours ago', status: 'In Progress', statusColor: 'bg-orange-50 text-orange-600' },
        { id: 'ISS-2395', title: 'Flickering lights in corridor', time: '1 day ago', status: 'Resolved', statusColor: 'bg-green-50 text-green-600' },
    ];

    return (
        <div className="space-y-6">
            {/* SLA Resolution Times */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <h3 className="mb-6 text-sm font-bold text-foreground flex items-center gap-2">
                    <Clock className="text-teal-600" size={18} />
                    SLA Resolution Times
                </h3>

                <div className="relative space-y-6 pl-2">
                    {/* Vertical Line */}
                    {/* <div className="absolute left-[19px] top-2 bottom-4 w-[1px] bg-border z-0"></div> */}

                    {slaItems.map((item, index) => (
                        <div key={index} className="relative z-10 flex items-start justify-between group">
                            <div className="flex items-start gap-4">
                                <item.icon size={16} className={cn("mt-0.5", item.color)} />
                                <div>
                                    <p className="text-xs font-bold text-foreground leading-tight">{item.label}</p>
                                    <p className="text-[10px] text-muted-foreground leading-tight">{item.time.includes('d') ? '1-2 days' : `2-${parseInt(item.time) + 2} hours`}</p>
                                </div>
                            </div>
                            <span className={cn("text-xs font-bold", item.color)}>{item.time}</span>
                        </div>
                    ))}
                </div>

                <div className="mt-6 pt-4 border-t border-border">
                    <p className="text-[10px] text-muted-foreground leading-relaxed flex gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500 mt-1 flex-shrink-0"></span>
                        SLA times start from issue assignment to staff member. Critical issues are prioritized automatically.
                    </p>
                </div>
            </div>

            {/* Recent Submissions */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <h3 className="mb-4 text-sm font-bold text-foreground flex items-center gap-2">
                    <div className="h-2 w-2 rounded-sm bg-teal-600"></div>
                    Recent Submissions
                </h3>

                <div className="space-y-3">
                    {recentSubmissions.map((sub, idx) => (
                        <div key={idx} className="rounded-lg border border-border bg-background p-3 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-bold text-teal-600 font-mono">{sub.id}</span>
                                <span className={cn("px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider", sub.statusColor)}>
                                    {sub.status}
                                </span>
                            </div>
                            <p className="text-xs font-medium text-foreground mb-1">{sub.title}</p>
                            <p className="text-[10px] text-muted-foreground">{sub.time}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Tips */}
            <div className="pl-2">
                <h3 className="text-xs font-bold text-foreground mb-3 flex items-center gap-2">
                    <Sparkles size={14} className="text-teal-600" /> Quick Tips
                </h3>
                <ul className="space-y-2">
                    {[
                        "Be specific about the location and issue details",
                        "Upload clear photos for faster resolution",
                        "Select appropriate priority level",
                        "Track your issue status in real-time"
                    ].map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-[10px] text-muted-foreground">
                            <CheckCircle2 size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                            {tip}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
