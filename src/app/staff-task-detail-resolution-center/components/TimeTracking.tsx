'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, PenLine, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function TimeTracking() {
    const [isActive, setIsActive] = useState(true); // Default active as per screenshot "01:30:23"
    const [seconds, setSeconds] = useState(5423); // 1h 30m 23s

    useEffect(() => {
        let interval: any = null;
        if (isActive) {
            interval = setInterval(() => {
                setSeconds(seconds => seconds + 1);
            }, 1000);
        } else if (!isActive && seconds !== 0) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isActive, seconds]);

    const formatTime = (totalSeconds: number) => {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className="rounded-xl border border-border bg-card p-5 shadow-warm">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Timer size={16} className="text-teal-600" />
                    <div>
                        <h3 className="text-sm font-bold text-foreground">Time Tracking</h3>
                        <p className="text-[10px] text-muted-foreground">Started at 10:00 AM</p>
                    </div>
                </div>
                <button className="text-muted-foreground hover:text-primary transition-colors">
                    <PenLine size={14} />
                </button>
            </div>

            <div className="bg-muted/30 rounded-lg py-4 border border-border text-center mb-6">
                <div className="font-mono text-3xl font-bold text-foreground tracking-widest tabular-nums">
                    {formatTime(seconds)}
                </div>
                <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest mt-1">
                    Hours • Minutes • Seconds
                </div>
            </div>

            <div className="flex gap-3">
                <button
                    onClick={() => setIsActive(!isActive)}
                    className={cn(
                        "flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wide transition-all shadow-sm active:scale-95",
                        isActive
                            ? "bg-amber-600 text-white hover:bg-amber-700 shadow-amber-600/20"
                            : "bg-green-600 text-white hover:bg-green-700 shadow-green-600/20"
                    )}
                >
                    {isActive ? <><Pause size={16} fill="currentColor" /> Pause</> : <><Play size={16} fill="currentColor" /> Resume</>}
                </button>
                <button
                    onClick={() => setSeconds(0)}
                    className="flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wide border border-border bg-background text-foreground hover:bg-muted transition-colors"
                >
                    <RotateCcw size={16} /> Reset
                </button>
            </div>
        </div>
    );
}
