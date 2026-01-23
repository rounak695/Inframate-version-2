'use client';

import React from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FilterBar() {
    const tabs = [
        { label: 'All Tasks', count: 6, active: true },
        { label: 'Assigned', count: 3, active: false },
        { label: 'Started', count: 1, active: false },
        { label: 'In Progress', count: 1, active: false },
        { label: 'Completed', count: 1, active: false },
    ];

    return (
        <div className="space-y-4">
            {/* Search and Sort Row */}
            <div className="flex gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 text-muted-foreground" size={16} />
                    <input
                        type="text"
                        placeholder="Search tasks by title, location, or st..."
                        className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-4 text-sm text-foreground placeholder-muted-foreground shadow-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                </div>

                <div className="min-w-[140px]">
                    <div className="relative">
                        <select className="w-full appearance-none rounded-xl border border-border bg-card py-2.5 pl-4 pr-8 text-sm text-foreground shadow-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none cursor-pointer">
                            <option>Priority</option>
                            <option>Date</option>
                            <option>Status</option>
                        </select>
                        <div className="pointer-events-none absolute right-3 top-2.5 text-muted-foreground">
                            <Filter size={14} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter Tabs Row */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {tabs.map((tab) => (
                    <button
                        key={tab.label}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all border",
                            tab.active
                                ? "bg-teal-600 text-white border-teal-600 shadow-md"
                                : "bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground"
                        )}
                    >
                        {tab.active && <SlidersHorizontal size={12} />}
                        {tab.label}
                        <span className={cn(
                            "px-1.5 py-0.5 rounded-full text-[10px]",
                            tab.active ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                        )}>{tab.count}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
