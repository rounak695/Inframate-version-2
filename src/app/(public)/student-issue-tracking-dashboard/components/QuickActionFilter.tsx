'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface QuickActionFilterProps {
    currentFilter: string;
    setFilter: (filter: string) => void;
}

export default function QuickActionFilter({ currentFilter, setFilter }: QuickActionFilterProps) {
    const filters = ['All', 'Active', 'Resolved', 'Critical'];

    return (
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
            {filters.map((filter) => (
                <button
                    key={filter}
                    onClick={() => setFilter(filter)}
                    className={cn(
                        "px-6 py-3 rounded-full text-xs font-bold transition-all whitespace-nowrap border min-h-[44px] flex items-center justify-center",
                        currentFilter === filter
                            ? "bg-primary text-primary-foreground border-primary shadow-sm"
                            : "bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground"
                    )}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
}
