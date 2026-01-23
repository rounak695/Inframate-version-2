'use client';

import React from 'react';
import { Share2, MoreVertical, Camera, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function TaskDetailHeader() {
    const router = useRouter();

    return (
        <div className="space-y-4">
            {/* Top Bar: Breadcrumb + Actions */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <button onClick={() => router.back()} className="hover:text-primary transition-colors flex items-center gap-1">
                        <ArrowLeft size={14} /> My Tasks
                    </button>
                    <span>/</span>
                    <span className="font-medium text-foreground">Task Details</span>
                    <span>/</span>
                    <span>...</span>
                </div>

                <div className="flex items-center gap-2">
                    <div className="hidden md:flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wide flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span> In Progress
                        </span>
                    </div>
                    <button className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors">
                        <Share2 size={18} />
                    </button>
                    <button className="p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors">
                        <MoreVertical size={18} />
                    </button>
                </div>
            </div>

            {/* Title & Main Info */}
            <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono text-muted-foreground">#ISS-2026-1547</span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-700 border border-orange-200 uppercase">High</span>
                        </div>
                        <h1 className="text-2xl font-bold text-foreground font-heading leading-tight max-w-2xl">
                            Electrical Outlet Not Working in Room 204
                        </h1>
                    </div>
                    <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card hover:bg-muted transition-colors text-sm font-semibold shadow-sm">
                        <Camera size={16} /> Quick Photo
                    </button>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-2 gap-x-6 text-sm text-muted-foreground pb-4 border-b border-border">
                    <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">Category:</span> Electrical
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">Location:</span> Academic Block A, Room 204
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">Reported by:</span> Priya Sharma
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">Submitted:</span> 22/01/2026, 09:15 AM
                    </div>
                </div>

                {/* Description */}
                <div className="bg-blue-50/50 dark:bg-blue-900/10 rounded-lg p-4 border border-blue-100 dark:border-blue-900/20">
                    <h3 className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wide mb-1">Issue Description</h3>
                    <p className="text-sm text-foreground leading-relaxed">
                        The electrical outlet near the study desk in the corner is completely non-functional. Multiple devices have been tested and none receive power. Other outlets in the room appear to be working normally. This is affecting students ability to charge laptops and use desk lamps during evening study hours.
                    </p>
                </div>
            </div>

            {/* Reference Images */}
            <div>
                <h3 className="text-sm font-bold text-foreground mb-3">Reference Images (3)</h3>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-border">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-24 w-32 flex-shrink-0 rounded-lg bg-muted border border-border flex items-center justify-center overflow-hidden hover:opacity-90 transition-opacity cursor-pointer">
                            <span className="text-xs text-muted-foreground">Img {i}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
