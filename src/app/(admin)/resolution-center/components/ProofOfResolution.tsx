'use client';

import React from 'react';
import { Camera, CheckCircle2, Mic, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ProofOfResolution() {
    return (
        <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-5 shadow-warm">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-foreground">Proof of Resolution</h3>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-100">3 Required</span>
                </div>

                {/* Evidence Upload Slots */}
                <div className="space-y-4 mb-6">
                    {/* Before */}
                    <div className="flex items-center gap-3 rounded-lg border border-border p-2 bg-muted/10 hover:bg-muted/30 transition-colors">
                        <div className="h-12 w-12 rounded-md bg-gray-200 dark:bg-gray-800 flex items-center justify-center border border-dashed border-gray-400">
                            <span className="text-[8px] font-bold text-muted-foreground">IMG.01</span>
                        </div>
                        <div className="flex-1">
                            <span className="text-xs font-bold text-foreground block">Before Repair</span>
                            <span className="text-[10px] text-muted-foreground">Uploaded 10:00 AM</span>
                        </div>
                        <button className="text-xs text-primary font-medium hover:underline">Edit</button>
                    </div>

                    {/* During */}
                    <div className="flex items-center gap-3 rounded-lg border border-border p-2 bg-muted/10 hover:bg-muted/30 transition-colors">
                        <div className="h-12 w-12 rounded-md bg-gray-200 dark:bg-gray-800 flex items-center justify-center border border-dashed border-gray-400">
                            <span className="text-[8px] font-bold text-muted-foreground">IMG.02</span>
                        </div>
                        <div className="flex-1">
                            <span className="text-xs font-bold text-foreground block">During Repair</span>
                            <span className="text-[10px] text-muted-foreground">Uploaded 11:15 AM</span>
                        </div>
                        <button className="text-xs text-primary font-medium hover:underline">Edit</button>
                    </div>

                    {/* After */}
                    <div className="flex items-center gap-3 rounded-lg border border-dashed border-border p-2 bg-muted/5 hover:bg-muted/20 transition-colors cursor-pointer group">
                        <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                            <Camera size={14} className="text-muted-foreground group-hover:text-primary" />
                        </div>
                        <div className="flex-1">
                            <span className="text-xs font-bold text-muted-foreground group-hover:text-primary transition-colors block">After Repair (Required)</span>
                            <span className="text-[10px] text-muted-foreground">Tap to upload proof</span>
                        </div>
                    </div>
                </div>

                {/* Verification Notes */}
                <div className="mb-4">
                    <label className="text-xs font-semibold text-foreground mb-2 block">Verification Notes (Optional)</label>
                    <textarea
                        placeholder="Add any additional notes for verification..."
                        className="w-full h-20 rounded-lg border border-border bg-muted/30 p-3 text-sm text-foreground placeholder:text-muted-foreground focus:ring-1 focus:ring-primary focus:border-primary outline-none resize-none"
                    ></textarea>
                </div>

                {/* Student Verification Toggle */}
                <div className="rounded-lg bg-muted/30 p-3 border border-border flex items-start gap-3">
                    <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-400 text-primary focus:ring-primary cursor-pointer accent-primary" />
                    <div>
                        <div className="text-xs font-bold text-foreground">Request Student Verification</div>
                        <div className="text-[10px] text-muted-foreground mt-0.5 leading-tight">Student will be notified to verify the resolution before final closure.</div>
                    </div>
                </div>
            </div>

            {/* Resolution Summary Block */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-warm">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-foreground">Resolution Summary</h3>
                    <button className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground hover:text-foreground">
                        <Mic size={12} /> Voice Note
                    </button>
                </div>
                <div className="bg-muted/30 border border-border rounded-lg p-3 text-xs text-foreground leading-relaxed italic mb-4">
                    "Replaced faulty outlet and checked wiring connections. All circuits tested and functioning properly."
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                    {['Replaced faulty component', 'Cleaned and maintained', 'Repaired damaged section', 'Installed new fixture'].map(tag => (
                        <span key={tag} className="px-2 py-1 rounded bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-medium">
                            • {tag}
                        </span>
                    ))}
                    <button className="px-2 py-1 rounded bg-muted text-muted-foreground border border-border text-[10px] font-medium hover:bg-muted/80">
                        + Adjust/Add settings
                    </button>
                </div>

                <div className="flex items-center gap-2 mb-6">
                    <div className="h-1.5 w-1.5 rounded-full bg-teal-600 flex-shrink-0" />
                    <p className="text-[10px] text-teal-600 font-medium leading-tight">
                        All photos and notes are automatically saved. Completion photos are required before marking task as resolved.
                    </p>
                </div>

                <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-green-700 transition-all hover:shadow-green-600/20 active:scale-[0.98]">
                    <CheckCircle2 size={18} /> Mark as Resolved
                </button>
            </div>
        </div>
    );
}
