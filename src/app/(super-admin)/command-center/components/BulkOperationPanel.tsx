'use client';

import React from 'react';
import { Settings, RefreshCw, AlertOctagon } from 'lucide-react';

export default function BulkOperationPanel() {
    return (
        <div className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-md">
            <h3 className="mb-4 text-lg font-semibold text-white">Bulk Operations</h3>
            <div className="space-y-3">
                <button className="flex w-full items-center justify-between rounded-lg bg-white/5 p-3 text-left hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-blue-500/20 p-2 text-blue-500"><RefreshCw size={18} /></div>
                        <div>
                            <p className="font-medium text-white">System Sync</p>
                            <p className="text-xs text-gray-400">Sync all campus databases</p>
                        </div>
                    </div>
                </button>
                <button className="flex w-full items-center justify-between rounded-lg bg-white/5 p-3 text-left hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-yellow-500/20 p-2 text-yellow-500"><Settings size={18} /></div>
                        <div>
                            <p className="font-medium text-white">Global Config Update</p>
                            <p className="text-xs text-gray-400">Push settings to all clients</p>
                        </div>
                    </div>
                </button>
                <button className="flex w-full items-center justify-between rounded-lg bg-white/5 p-3 text-left hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-red-500/20 p-2 text-red-500"><AlertOctagon size={18} /></div>
                        <div>
                            <p className="font-medium text-white">Emergency Broadcast</p>
                            <p className="text-xs text-gray-400">Send alert to all admins</p>
                        </div>
                    </div>
                </button>
            </div>
        </div>
    );
}
