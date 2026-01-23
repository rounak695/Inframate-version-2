'use client';

import React from 'react';
import { Package, BellRing, Cloud, RefreshCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SystemIntegrationStatus() {
    return (
        <div className="rounded-xl border border-border bg-card p-5 shadow-warm">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-foreground">System Integration Status</h3>
                <RefreshCcw size={14} className="text-muted-foreground" />
            </div>

            <div className="space-y-4">
                {/* Inventory */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-md bg-muted text-muted-foreground">
                            <Package size={16} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-semibold text-foreground">Inventory Management</span>
                            <span className="text-[10px] text-muted-foreground">2 minutes ago</span>
                        </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-600 text-[10px] font-bold">Connected</span>
                </div>

                {/* Notifications */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-md bg-muted text-muted-foreground">
                            <BellRing size={16} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-semibold text-foreground">Admin Notifications</span>
                            <span className="text-[10px] text-muted-foreground">Just now</span>
                        </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-600 text-[10px] font-bold">Connected</span>
                </div>

                {/* Cloud Storage */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-md bg-muted text-muted-foreground">
                            <Cloud size={16} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-semibold text-foreground">Cloud Storage</span>
                            <span className="text-[10px] text-muted-foreground">Syncing...</span>
                        </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 text-[10px] font-bold animate-pulse">Syncing...</span>
                </div>
            </div>

            <div className="mt-5 pt-4 border-t border-border">
                <p className="text-[10px] text-muted-foreground leading-relaxed flex gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500 mt-1 flex-shrink-0"></span>
                    All data is automatically synced. Offline changes will be uploaded when connection is restored.
                </p>
            </div>
        </div>
    );
}
