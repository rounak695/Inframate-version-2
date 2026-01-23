'use client';

import React from 'react';
import { BarChart, Activity, Globe } from 'lucide-react';

export default function GlobalAnalytics() {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-md">
                <h3 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
                    <Globe className="text-teal-500" />
                    Global System Health
                </h3>
                <div className="space-y-4">
                    {['US East', 'EU West', 'Asia Pacific'].map(region => (
                        <div key={region} className="flex items-center justify-between">
                            <span className="text-gray-300">{region}</span>
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-24 rounded-full bg-gray-700 overflow-hidden">
                                    <div className="h-full bg-green-500 w-[98%]"></div>
                                </div>
                                <span className="text-xs text-green-400">99.9%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-md">
                <h3 className="mb-4 text-lg font-semibold text-white flex items-center gap-2">
                    <Activity className="text-purple-500" />
                    Resource Usage
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-black/20 p-4 text-center">
                        <p className="text-xs text-gray-400">Database Load</p>
                        <p className="text-xl font-bold text-white">42%</p>
                    </div>
                    <div className="rounded-lg bg-black/20 p-4 text-center">
                        <p className="text-xs text-gray-400">Storage Used</p>
                        <p className="text-xl font-bold text-white">1.2 TB</p>
                    </div>
                    <div className="rounded-lg bg-black/20 p-4 text-center">
                        <p className="text-xs text-gray-400">API Latency</p>
                        <p className="text-xl font-bold text-white">45ms</p>
                    </div>
                    <div className="rounded-lg bg-black/20 p-4 text-center">
                        <p className="text-xs text-gray-400">Active Users</p>
                        <p className="text-xl font-bold text-white">1,500+</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
