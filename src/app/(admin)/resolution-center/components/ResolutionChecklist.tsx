'use client';

import React, { useState } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChecklistItem {
    id: number;
    label: string;
    required: boolean;
    checked: boolean;
}

export default function ResolutionChecklist() {
    const [items, setItems] = useState<ChecklistItem[]>([
        { id: 1, label: "Assess the issue and identify root cause", required: true, checked: false },
        { id: 2, label: "Gather necessary tools and materials", required: true, checked: false },
        { id: 3, label: "Follow safety protocols and wear protective equipment", required: true, checked: false },
        { id: 4, label: "Turn off main power supply", required: true, checked: false },
        { id: 5, label: "Test circuits with multimeter", required: true, checked: false },
        { id: 6, label: "Replace faulty components", required: false, checked: false },
        { id: 7, label: "Verify proper grounding", required: true, checked: false },
    ]);

    const toggle = (id: number) => {
        setItems(items.map(i => i.id === id ? { ...i, checked: !i.checked } : i));
    };

    const completedCount = items.filter(i => i.checked).length;
    const progress = (completedCount / items.length) * 100;
    const requiredRemaining = items.filter(i => i.required && !i.checked).length;

    return (
        <div className="rounded-xl border border-border bg-card p-6 shadow-warm">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-foreground">Resolution Checklist</h3>
                <span className="text-xs text-muted-foreground">{completedCount}/{items.length} completed</span>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden mb-5">
                <div
                    className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {requiredRemaining > 0 && (
                <div className="flex items-center gap-2 mb-4 text-xs text-orange-600 bg-orange-50 px-3 py-2 rounded-lg border border-orange-100">
                    <AlertTriangle size={14} />
                    <span className="font-medium">{requiredRemaining} required steps remaining</span>
                </div>
            )}

            <div className="space-y-1">
                {items.map((item) => (
                    <label
                        key={item.id}
                        className={cn(
                            "flex items-start gap-3 rounded-lg p-3 cursor-pointer transition-all border border-transparent",
                            item.checked
                                ? "bg-muted/30 text-muted-foreground line-through"
                                : "hover:bg-muted hover:border-border text-foreground"
                        )}
                    >
                        <input
                            type="checkbox"
                            checked={item.checked}
                            onChange={() => toggle(item.id)}
                            className="mt-0.5 h-4 w-4 rounded border-gray-400 text-primary focus:ring-primary cursor-pointer accent-primary"
                        />
                        <div className="flex-1 text-sm leading-snug">
                            {item.label}
                            {item.required && <span className="ml-1.5 text-xs text-red-500 font-bold">*Required</span>}
                        </div>
                    </label>
                ))}
            </div>
        </div>
    );
}
