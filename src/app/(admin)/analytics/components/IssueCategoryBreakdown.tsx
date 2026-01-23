'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '@/lib/utils';


interface IssueCategoryBreakdownProps {
    data: { name: string; value: number; color: string }[];
}

export default function IssueCategoryBreakdown({ data }: IssueCategoryBreakdownProps) {
    return (
        <div className="bg-card border border-border rounded-xl p-6 shadow-warm h-[320px] flex flex-col">
            <h3 className="font-bold text-foreground">Issue Category Breakdown</h3>
            <p className="text-xs text-muted-foreground mb-4">Distribution by category type</p>

            <div className="flex-1 flex items-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '8px', color: 'var(--color-foreground)' }}
                            itemStyle={{ color: 'var(--color-foreground)' }}
                        />
                    </PieChart>
                </ResponsiveContainer>

                {/* Custom Legend */}
                <div className="w-1/3 space-y-2">
                    {data.map((item) => (
                        <div key={item.name} className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                            <div className="flex flex-col">
                                <span className="text-xs font-medium text-foreground">{item.name}</span>
                                <span className="text-[10px] text-muted-foreground">{item.value}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
