'use client';

import React from 'react';
import { Camera, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ProgressDocumentation() {
    return (
        <div className="rounded-xl border border-border bg-card p-6 shadow-warm">
            <h3 className="font-bold text-foreground mb-6">Progress Documentation</h3>

            <div className="space-y-8">
                {/* Before Stage */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded uppercase">Before (1)</span>
                        <button className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-teal-600 text-white text-[10px] font-bold hover:bg-teal-700 transition-colors">
                            <Camera size={12} /> Add Photo
                        </button>
                    </div>
                    <div className="h-48 rounded-lg bg-black/5 overflow-hidden relative border border-border group">
                        {/* Placeholder for image */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-800 text-muted-foreground text-xs">
                            [Image Placeholder: Electrical Socket with Burn Marks]
                        </div>
                        <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/70 text-white text-[10px] font-bold rounded backdrop-blur-sm">
                            10:00 AM
                        </div>
                    </div>
                </div>

                {/* During Stage */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded uppercase">During (1)</span>
                        <button className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-teal-600 text-white text-[10px] font-bold hover:bg-teal-700 transition-colors">
                            <Camera size={12} /> Add Photo
                        </button>
                    </div>
                    <div className="h-48 rounded-lg bg-black/5 overflow-hidden relative border border-border group">
                        {/* Placeholder for image */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-800 text-muted-foreground text-xs">
                            [Image Placeholder: Worker Testing Wires]
                        </div>
                        <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/70 text-white text-[10px] font-bold rounded backdrop-blur-sm">
                            11:15 AM
                        </div>
                    </div>
                </div>

                {/* After Stage */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded uppercase">After (0)</span>
                        <button className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-teal-600 text-white text-[10px] font-bold hover:bg-teal-700 transition-colors">
                            <Plus size={12} /> Add Photo
                        </button>
                    </div>
                    <div className="border-2 border-dashed border-border rounded-lg h-24 flex flex-col items-center justify-center hover:bg-muted/50 cursor-pointer transition-colors text-muted-foreground">
                        <Camera size={20} className="mb-2 opacity-50" />
                        <span className="text-[10px] font-medium">No photos added yet</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
