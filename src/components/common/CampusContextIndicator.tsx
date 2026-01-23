'use client';

import React from 'react';
import { Building2 } from 'lucide-react';

interface CampusContextProps {
    campusName?: string;
    campusCode?: string;
    currentCampus?: { id: string; name: string; location: string };
    availableCampuses?: any[];
    showSwitcher?: boolean;
    compact?: boolean;
}

export default function CampusContextIndicator(props: CampusContextProps) {
    // Use props or fallback
    const name = props.currentCampus?.name || props.campusName || 'Main Campus';
    const code = props.currentCampus?.id || props.campusCode || 'MAIN-01';

    return (
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-teal-500/10 text-teal-400">
                <Building2 size={16} />
            </div>
            <div className="hidden sm:block">
                <p className="text-xs font-medium text-white">{name}</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-400">{code}</p>
            </div>
        </div>
    );
}