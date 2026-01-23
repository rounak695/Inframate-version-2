'use client';

import React from 'react';
import { ChevronDown, Tag, AlertCircle, CheckCircle2, SlidersHorizontal, RotateCw, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FilterSidebar() {
    return (
        <div className="w-64 flex-shrink-0 border-r border-border bg-card p-5 h-full overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-foreground font-heading tracking-tight flex items-center gap-2 text-lg">
                    <SlidersHorizontal size={18} className="text-primary" /> Filters
                </h3>
                <button className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors uppercase tracking-wide">Reset All</button>
            </div>

            <div className="space-y-8">
                {/* Issue Categories */}
                <div>
                    <div className="flex items-center justify-between text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">
                        <span>Issue Categories</span>
                        <span className="bg-muted text-foreground px-2 py-0.5 rounded-full text-[10px]">12</span>
                    </div>
                    <div className="space-y-1">
                        {[
                            { name: 'Electrical Engineering', count: 32 },
                            { name: 'Mechanical Engineering', count: 28 },
                            { name: 'Civil Engineering', count: 19 },
                            { name: 'Library', count: 15 },
                            { name: 'Administration', count: 12 },
                        ].map((cat) => (
                            <div key={cat.name} className="flex items-center justify-between py-2 px-3 -mx-3 rounded-lg hover:bg-primary/5 cursor-pointer text-sm text-foreground hover:text-primary group transition-all duration-200">
                                <span className="font-medium">{cat.name}</span>
                                <span className="text-xs text-muted-foreground group-hover:text-primary/70 font-semibold">{cat.count}</span>
                            </div>
                        ))}
                        <button className="text-xs font-semibold text-muted-foreground mt-3 hover:text-primary flex items-center gap-1 transition-colors pl-1">
                            Show 4 more <ChevronDown size={12} />
                        </button>
                    </div>
                </div>

                {/* Priority Level */}
                <div>
                    <button className="flex items-center justify-between w-full text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 hover:text-foreground transition-colors">
                        <span>Priority Level</span>
                        <span className="bg-muted text-foreground px-2 py-0.5 rounded-full text-[10px]">4</span>
                    </button>
                    <div className="space-y-2">
                        {[
                            { name: 'Critical', count: 12, color: 'bg-red-500 shadow-red-500/30' },
                            { name: 'High', count: 34, color: 'bg-orange-500 shadow-orange-500/30' },
                            { name: 'Medium', count: 89, color: 'bg-blue-500 shadow-blue-500/30' },
                            { name: 'Low', count: 56, color: 'bg-gray-400' },
                        ].map((prio) => (
                            <div key={prio.name} className="flex items-center gap-3 py-1.5 cursor-pointer group hover:bg-muted/50 rounded-md px-2 -mx-2 transition-colors">
                                <div className={cn("h-2.5 w-2.5 rounded-full shadow-sm", prio.color)} />
                                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors flex-1">{prio.name}</span>
                                <span className="text-xs text-muted-foreground font-semibold">{prio.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Status */}
                <div>
                    <button className="flex items-center justify-between w-full text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 hover:text-foreground transition-colors">
                        <span>Status</span>
                        <span className="bg-muted text-foreground px-2 py-0.5 rounded-full text-[10px]">6</span>
                    </button>
                    <div className="space-y-2">
                        {[
                            { name: 'Submitted', count: 45, icon: AlertCircle, color: "text-blue-500" },
                            { name: 'Assigned', count: 38, icon: RefreshCw, color: "text-orange-500" },
                            { name: 'In Progress', count: 52, icon: RotateCw, color: "text-yellow-500" },
                            { name: 'Resolved', count: 112, icon: CheckCircle2, color: "text-green-500" },
                        ].map((status) => (
                            <div key={status.name} className="flex items-center gap-3 py-1.5 cursor-pointer group hover:bg-muted/50 rounded-md px-2 -mx-2 transition-colors">
                                <status.icon size={16} className={cn("transition-colors", status.color)} />
                                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors flex-1">{status.name}</span>
                                <span className="text-xs text-muted-foreground font-semibold">{status.count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
