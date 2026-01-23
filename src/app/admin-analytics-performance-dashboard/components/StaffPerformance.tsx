'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Rajesh Kumar', resolved: 85, pending: 12 },
    { name: 'Priya Sharma', resolved: 95, pending: 8 },
    { name: 'Amit Patel', resolved: 78, pending: 15 },
    { name: 'Sneha Reddy', resolved: 88, pending: 9 },
];

export default function StaffPerformance() {
    return (
        <div className="bg-card border border-border rounded-xl p-6 shadow-warm">
            <h3 className="font-bold text-foreground">Staff Performance Comparison</h3>
            <p className="text-xs text-muted-foreground mb-6">Resolved vs pending issues by staff member</p>

            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        barSize={40}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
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
                            cursor={{ fill: 'var(--color-muted)/20' }}
                            contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '8px', color: 'var(--color-foreground)' }}
                            itemStyle={{ color: 'var(--color-foreground)' }}
                        />
                        <Legend iconType="circle" />
                        <Bar
                            dataKey="resolved"
                            name="Resolved"
                            fill="var(--color-secondary)" // Green
                            radius={[4, 4, 0, 0]}
                        />
                        <Bar
                            dataKey="pending"
                            name="Pending"
                            fill="var(--color-primary)"   // Orange
                            radius={[4, 4, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
