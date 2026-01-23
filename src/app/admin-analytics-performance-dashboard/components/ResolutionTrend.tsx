'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const data = [
    { name: 'Jan', avg: 14, target: 14 },
    { name: 'Feb', avg: 13, target: 14 },
    { name: 'Mar', avg: 12.5, target: 14 },
    { name: 'Apr', avg: 13, target: 14 },
    { name: 'May', avg: 12, target: 14 },
    { name: 'Jun', avg: 12.2, target: 14 },
];

export default function ResolutionTrend() {
    return (
        <div className="bg-card border border-border rounded-xl p-6 shadow-warm h-[320px] flex flex-col">
            <h3 className="font-bold text-foreground">Resolution Time Trends</h3>
            <p className="text-xs text-muted-foreground mb-4">Average resolution time vs target (Hours)</p>

            <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '8px' }}
                            itemStyle={{ color: 'var(--color-foreground)' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="avg"
                            stroke="var(--color-primary)" /* Orange/Teal dynamic */
                            strokeWidth={2}
                            dot={{ r: 4, fill: 'var(--color-primary)', strokeWidth: 0 }}
                            activeDot={{ r: 6 }}
                        />
                        <Line
                            type="monotone"
                            dataKey="target"
                            stroke="#ef4444"
                            strokeWidth={2}
                            strokeDasharray="5 5"
                            dot={false}
                        />
                    </LineChart>
                </ResponsiveContainer>

                <div className="flex items-center justify-center gap-6 mt-2">
                    <div className="flex items-center gap-2">
                        <span className="h-0.5 w-4 bg-primary rounded-full"></span>
                        <span className="text-xs text-muted-foreground">Avg Resolution Time</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-0.5 w-4 bg-red-500 border-t border-dashed border-red-500"></span>
                        <span className="text-xs text-muted-foreground">Target Time</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
