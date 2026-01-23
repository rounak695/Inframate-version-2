'use client';

import React from 'react';
import { cn } from '@/lib/utils';

// Mock Data for Heatmap
const timeSlots = ['Morning', 'Afternoon', 'Evening', 'Night'];
const departments = ['Electrical', 'Plumbing', 'Carpentry', 'HVAC', 'IT Infrastructure'];

// 0 = low/none (green text), 1-2 = medium (orange), 3+ = high (red)

interface SLABreachHeatmapProps {
    data: number[][];
}

const getCellColor = (value: number) => {
    if (value === 0) return 'text-green-500 hover:bg-green-50 dark:hover:bg-green-900/10';
    if (value <= 2) return 'text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/10';
    return 'text-red-500 font-bold hover:bg-red-50 dark:hover:bg-red-900/10';
};

export default function SLABreachHeatmap({ data }: SLABreachHeatmapProps) {
    if (!data) {
        console.warn('SLABreachHeatmap: data is missing');
        return <div className="p-6 text-red-500">No Data Available</div>;
    }
    return (
        <div className="bg-card border border-border rounded-xl p-6 shadow-warm h-full flex flex-col">
            <h3 className="font-bold text-foreground">SLA Breach Heatmap</h3>
            <p className="text-xs text-muted-foreground mb-6">Breach frequency by department and time period</p>

            <div className="w-full overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="py-3 px-4 font-semibold text-muted-foreground uppercase text-xs w-1/5">Department</th>
                            {timeSlots.map((slot) => (
                                <th key={slot} className="py-3 px-4 font-semibold text-muted-foreground uppercase text-xs text-center">{slot}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {departments.map((dept, rowIndex) => (
                            <tr key={dept} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                                <td className="py-4 px-4 font-medium text-foreground">{dept}</td>
                                {timeSlots.map((_, colIndex) => {
                                    const value = data[rowIndex][colIndex];
                                    return (
                                        <td key={colIndex} className="py-4 px-4 text-center">
                                            <span className={cn("inline-block w-8 h-8 leading-8 rounded-full transition-colors cursor-default", getCellColor(value))}>
                                                {value}
                                            </span>
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-auto pt-4 flex items-center justify-end gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-500"></span> 0 breaches
                </div>
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-orange-500"></span> 1-2 breaches
                </div>
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-500"></span> 3+ breaches
                </div>
            </div>
        </div>
    );
}
