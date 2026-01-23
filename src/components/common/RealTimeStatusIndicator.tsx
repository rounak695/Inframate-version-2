'use client';

import React from 'react';

interface StatusIndicatorProps {
    status?: 'online' | 'offline' | 'busy' | 'away';
    showLabel?: boolean;
    role?: string;
    variant?: string;
    position?: string;
    compact?: boolean;
}

export default function RealTimeStatusIndicator({ status = 'online', showLabel = false, ...props }: StatusIndicatorProps) {
    const colors: Record<string, string> = {
        online: 'bg-green-500',
        offline: 'bg-gray-500',
        busy: 'bg-red-500',
        away: 'bg-yellow-500',
    };

    const labels: Record<string, string> = {
        online: 'Online',
        offline: 'Offline',
        busy: 'Do Not Disturb',
        away: 'Away',
    };

    return (
        <div className="flex items-center gap-2">
            <span className={`relative flex h-3 w-3`}>
                {status === 'online' && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                )}
                <span className={`relative inline-flex rounded-full h-3 w-3 ${colors[status] || colors.online}`}></span>
            </span>
            {showLabel && <span className="text-xs font-medium text-gray-400">{labels[status] || 'Online'}</span>}
        </div>
    );
}