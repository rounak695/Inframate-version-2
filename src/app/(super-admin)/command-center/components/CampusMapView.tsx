'use client';

import React from 'react';
import { MapPin } from 'lucide-react';

export default function CampusMapView() {
    return (
        <div className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-md h-[400px] relative overflow-hidden bg-slate-900">
            <div className="absolute top-4 left-4 z-10">
                <h3 className="text-lg font-semibold text-white">Campus Locations</h3>
                <p className="text-xs text-gray-400">Live Status Overview</p>
            </div>

            {/* Placeholder Map Visualization */}
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
                <span className="text-6xl font-bold text-gray-700 select-none">MAP VIEW</span>
            </div>

            {/* Mock Pins */}
            <div className="absolute top-1/2 left-1/3 flex flex-col items-center gap-1">
                <MapPin className="text-teal-500 animate-bounce" />
                <span className="text-xs bg-black/50 px-2 py-1 rounded text-white">Mumbai</span>
            </div>
            <div className="absolute top-1/3 left-2/3 flex flex-col items-center gap-1">
                <MapPin className="text-green-500 animate-bounce" style={{ animationDelay: '0.5s' }} />
                <span className="text-xs bg-black/50 px-2 py-1 rounded text-white">Delhi</span>
            </div>
        </div>
    );
}
