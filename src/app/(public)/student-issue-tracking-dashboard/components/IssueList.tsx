'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, CircleCheck, Clock, ChevronRight, User, MoreHorizontal, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const myIssues = [
    {
        id: 'ISS-2024-101',
        title: 'Broken Projector in Room 301',
        location: 'Academic Block A, 3rd Floor',
        status: 'In Progress',
        date: '2 days ago',
        priority: 'High',
        assignedTo: 'Rajesh Kumar (IT)',
        sla: '4h remaining',
        step: 2 // 0: Submitted, 1: Assigned, 2: In Progress, 3: Resolved
    },
    {
        id: 'ISS-2024-102',
        title: 'Water Leak in Restroom',
        location: 'Hostel Block B, Ground Floor',
        status: 'Assigned',
        date: '1 day ago',
        priority: 'Medium',
        assignedTo: 'Pending Assignment',
        sla: '24h remaining',
        step: 1
    },
    {
        id: 'ISS-2024-098',
        title: 'Wifi Connectivity Issue',
        location: 'Library, Reading Hall 2',
        status: 'Resolved',
        date: '5 days ago',
        priority: 'Low',
        assignedTo: 'Network Team',
        sla: 'Completed in 2h',
        step: 3
    },
];

const steps = ['Submitted', 'Assigned', 'In Progress', 'Resolved'];

export default function IssueList({ filter }: { filter: string }) {
    // Mock filter logic
    const filteredIssues = filter === 'All'
        ? myIssues
        : myIssues.filter(i =>
            filter === 'Active' ? i.status !== 'Resolved' :
                filter === 'Resolved' ? i.status === 'Resolved' :
                    i.priority === filter
        );

    return (
        <div className="space-y-4">
            {filteredIssues.map((issue) => (
                <Link href={`/student-issue-detail-communication-center?id=${issue.id}`} key={issue.id} className="block group">
                    <div className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-all hover:border-primary/50 group-hover:bg-accent/5">

                        {/* Header: ID, Priority, Date */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <span className="px-2 py-1 rounded bg-muted text-[10px] font-mono font-bold text-foreground ml-0.5">{issue.id}</span>
                                <span className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                                    issue.priority === 'High' ? "bg-red-50 text-red-600" :
                                        issue.priority === 'Medium' ? "bg-amber-50 text-amber-600" :
                                            "bg-blue-50 text-blue-600"
                                )}>
                                    {issue.priority}
                                </span>
                            </div>
                            <span className="text-[10px] text-muted-foreground font-medium">{issue.date}</span>
                        </div>

                        {/* Title & Location */}
                        <div className="mb-6">
                            <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                                {issue.title}
                                <ChevronRight size={16} className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all text-primary" />
                            </h3>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                                <MapPin size={12} />
                                {issue.location}
                            </div>
                        </div>

                        {/* Stepper */}
                        <div className="mb-6 relative">
                            <div className="absolute top-1.5 left-0 w-full h-0.5 bg-muted rounded">
                                <div
                                    className="h-full bg-primary transition-all duration-500 rounded"
                                    style={{ width: `${(issue.step / 3) * 100}%` }}
                                ></div>
                            </div>
                            <div className="flex justify-between relative z-10">
                                {steps.map((label, idx) => {
                                    const isCompleted = idx <= issue.step;
                                    const isCurrent = idx === issue.step;
                                    return (
                                        <div key={label} className="flex flex-col items-center gap-1.5">
                                            <div className={cn(
                                                "w-3 h-3 rounded-full border-2 transition-colors",
                                                isCompleted ? "bg-primary border-primary" : "bg-card border-muted",
                                                isCurrent && "ring-2 ring-primary/30"
                                            )}></div>
                                            <span className={cn(
                                                "text-[9px] font-bold uppercase tracking-wider transition-colors",
                                                isCompleted ? "text-foreground" : "text-muted-foreground"
                                            )}>{label}</span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Footer: Assigned & SLA */}
                        <div className="pt-4 border-t border-border flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-[10px] font-bold">
                                    {issue.assignedTo.charAt(0)}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-foreground">{issue.assignedTo}</span>
                                    <span className="text-[9px] text-muted-foreground">Assigned Staff</span>
                                </div>
                            </div>

                            <div className={cn(
                                "flex items-center gap-1.5 text-[10px] font-bold rounded px-2 py-1",
                                issue.status === 'Resolved' ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600 animate-pulse"
                            )}>
                                <Clock size={12} />
                                {issue.sla}
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}
