'use client';

import React from 'react';
import { CircleCheck, Clock, TriangleAlert, ClipboardList } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function StatsOverview() {
    const stats = [
        { label: 'Total Tasks', value: '6', icon: ClipboardList, color: 'text-teal-600', bg: 'bg-teal-50' },
        { label: 'Completed Today', value: '1', icon: CircleCheck, color: 'text-green-600', bg: 'bg-green-50' },
        { label: 'Avg. Time', value: '2.5h', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Urgent Pending', value: '1', icon: TriangleAlert, color: 'text-red-600', bg: 'bg-red-50' },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-card border border-border rounded-xl p-4 shadow-warm flex flex-col justify-between hover:shadow-warm-md transition-shadow"
                >
                    <div className="flex items-start justify-between">
                        <div className={cn("p-2 rounded-lg", stat.bg)}>
                            <stat.icon className={cn("h-5 w-5", stat.color)} />
                        </div>
                    </div>
                    <div className="mt-3">
                        <h3 className="text-2xl font-bold text-foreground font-heading">{stat.value}</h3>
                        <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
