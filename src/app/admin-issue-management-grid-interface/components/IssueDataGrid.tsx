'use client';

import React from 'react';
import {
    MoreHorizontal,
    TriangleAlert,
    Clock,
    CircleCheck,
    Zap,
    Wrench,
    Sofa,
    Fan,
    Wifi,
    Eye,
    Pencil,
    Download,
    Filter,
    Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import AppImage from '@/components/ui/AppImage';

// Mock Data matching the screenshot
const issues = [
    {
        id: 'INF-2026-0234',
        date: '22/01/2026',
        time: '14:32',
        student: { name: 'Rahul Verma', phone: '+91 98765 43210', avatar: 'R' },
        category: { name: 'Electrical', icon: Zap },
        priority: 'Critical',
        status: 'Submitted',
        assignee: null,
        sla: { val: '2h left', status: 'warning' },
        hasProof: false
    },
    {
        id: 'INF-2026-0233',
        date: '22/01/2026',
        time: '13:15',
        student: { name: 'Priya Sharma', phone: '+91 98765 43211', avatar: 'P' },
        category: { name: 'Plumbing', icon: Wrench },
        priority: 'High',
        status: 'Assigned',
        assignee: { name: 'Rajesh Kumar', avatar: 'RK' },
        sla: { val: '22h left', status: 'ok' },
        hasProof: false
    },
    {
        id: 'INF-2026-0232',
        date: '22/01/2026',
        time: '11:45',
        student: { name: 'Amit Patel', phone: '+91 98765 43212', avatar: 'A' },
        category: { name: 'Furniture', icon: Sofa },
        priority: 'Medium',
        status: 'In Progress',
        assignee: { name: 'Priya Sharma', avatar: 'PS' },
        sla: { val: '46h left', status: 'ok' },
        hasProof: false
    },
    {
        id: 'INF-2026-0231',
        date: '22/01/2026',
        time: '10:20',
        student: { name: 'Sneha Reddy', phone: '+91 98765 43213', avatar: 'S' },
        category: { name: 'HVAC', icon: Fan },
        priority: 'High',
        status: 'Resolved',
        assignee: { name: 'Amit Patel', avatar: 'AP' },
        sla: { val: '18h left', status: 'ok' },
        hasProof: true
    },
    {
        id: 'INF-2026-0230',
        date: '22/01/2026',
        time: '09:10',
        student: { name: 'Vikram Singh', phone: '+91 98765 43214', avatar: 'V' },
        category: { name: 'Network/IT', icon: Wifi },
        priority: 'Critical',
        status: 'Assigned',
        assignee: { name: 'Rajesh Kumar', avatar: 'RK' },
        sla: { val: '6h overdue', status: 'danger' },
        hasProof: false
    },
    {
        id: 'INF-2026-0229',
        date: '21/01/2026',
        time: '16:30',
        student: { name: 'Anjali Gupta', phone: '+91 98765 43215', avatar: 'A' },
        category: { name: 'Cleaning', icon: Zap }, // Using Zap as placeholder
        priority: 'Low',
        status: 'Verified',
        assignee: { name: 'Priya Sharma', avatar: 'PS' },
        sla: { val: '70h left', status: 'ok' },
        hasProof: true
    },
    {
        id: 'INF-2026-0228',
        date: '21/01/2026',
        time: '15:00',
        student: { name: 'Karthik Iyer', phone: '+91 98765 43216', avatar: 'K' },
        category: { name: 'Electrical', icon: Zap },
        priority: 'Medium',
        status: 'In Progress',
        assignee: { name: 'Amit Patel', avatar: 'AP' },
        sla: { val: '42h left', status: 'ok' },
        hasProof: false
    },
    {
        id: 'INF-2026-0227',
        date: '21/01/2026',
        time: '14:15',
        student: { name: 'Divya Nair', phone: '+91 98765 43217', avatar: 'D' },
        category: { name: 'Plumbing', icon: Wrench },
        priority: 'High',
        status: 'Submitted',
        assignee: null,
        sla: { val: '5h overdue', status: 'danger' },
        hasProof: false
    },
];

const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
        'Submitted': 'text-blue-500 bg-blue-50 border-blue-100',
        'Assigned': 'text-primary bg-orange-50 border-orange-100', // Using Brand Orange for 'Assigned'/Active
        'In Progress': 'text-warning bg-yellow-50 border-yellow-100',
        'Resolved': 'text-secondary bg-green-50 border-green-100', // Using Brand Green
        'Verified': 'text-secondary bg-green-50 border-green-100'
    };
    // Fallback or specific override
    const badgeClass = styles[status] || 'text-muted-foreground bg-muted border-border';

    return (
        <span className={cn("px-2.5 py-1 rounded-full text-xs font-semibold border shadow-sm", badgeClass)}>
            {status}
        </span>
    );
}

const getPriorityBadge = (prio: string) => {
    const styles: Record<string, string> = {
        'Critical': 'bg-red-50 text-red-600 border-red-200',
        'High': 'bg-orange-50 text-orange-600 border-orange-200',
        'Medium': 'bg-blue-50 text-blue-600 border-blue-200',
        'Low': 'bg-gray-50 text-gray-600 border-gray-200'
    };
    return (
        <span className={cn("inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border shadow-sm transition-transform hover:scale-105", styles[prio])}>
            {prio}
        </span>
    );
};

const ChevronDownIcon = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>;


export default function IssueDataGrid() {
    return (
        <div className="flex flex-col h-full bg-card rounded-xl border border-border shadow-warm overflow-hidden">
            {/* Header Toolbar */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border bg-card">
                <div>
                    <h1 className="text-2xl font-bold text-foreground font-heading tracking-tight">Issue Management Grid</h1>
                    <p className="text-sm text-muted-foreground mt-1">Manage and track student issues efficiently.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background text-foreground hover:bg-muted transition-all duration-200 shadow-sm text-sm font-medium">
                        <Filter size={16} className="text-muted-foreground" /> Advanced Filters
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:brightness-110 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg text-sm font-medium">
                        <Download size={16} /> Export Data
                    </button>
                </div>
            </div>

            {/* Grid Header */}
            <div className="grid grid-cols-[auto_1.5fr_1.5fr_2fr_1.5fr_1.2fr_1.2fr_1.5fr_1.2fr_0.8fr_1fr] gap-4 px-6 py-4 border-b border-border bg-muted/30 text-xs font-bold text-muted-foreground uppercase tracking-wider items-center select-none">
                <div className="w-5"><input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary shadow-sm" /></div>
                <div className="flex items-center gap-1 cursor-pointer hover:text-foreground transition-colors group">Ticket ID <ChevronDownIcon size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                <div className="flex items-center gap-1 cursor-pointer hover:text-foreground transition-colors group">Submitted <ChevronDownIcon size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                <div className="font-semibold">Student</div>
                <div className="flex items-center gap-1 cursor-pointer hover:text-foreground transition-colors group">Category <ChevronDownIcon size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                <div className="flex items-center gap-1 cursor-pointer hover:text-foreground transition-colors group">Priority <ChevronDownIcon size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                <div className="flex items-center gap-1 cursor-pointer hover:text-foreground transition-colors group">Status <ChevronDownIcon size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                <div className="font-semibold">Assigned To</div>
                <div className="flex items-center gap-1 cursor-pointer hover:text-foreground transition-colors group">SLA Timer <ChevronDownIcon size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                <div className="font-semibold text-center">Proof</div>
                <div className="font-semibold text-right pr-4">Actions</div>
            </div>

            {/* Grid Body */}
            <div className="flex-1 overflow-y-auto bg-card">
                {issues.map((issue) => (
                    <div key={issue.id} className="grid grid-cols-[auto_1.5fr_1.5fr_2fr_1.5fr_1.2fr_1.2fr_1.5fr_1.2fr_0.8fr_1fr] gap-4 px-6 py-5 border-b border-border items-center hover:bg-muted/30 transition-all duration-200 group animate-in fade-in slide-in-from-bottom-2">
                        <div className="w-5"><input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" /></div>

                        <div className="font-mono text-primary text-sm font-semibold">{issue.id}</div>

                        <div>
                            <div className="text-sm font-medium text-foreground">{issue.date}</div>
                            <div className="text-xs text-muted-foreground">{issue.time}</div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-700 ring-2 ring-white shadow-sm">
                                {issue.student.avatar}
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-foreground">{issue.student.name}</div>
                                <div className="text-xs text-muted-foreground">{issue.student.phone}</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                            <div className="p-1.5 rounded-md bg-muted text-foreground">
                                <issue.category.icon size={14} />
                            </div>
                            {issue.category.name}
                        </div>

                        <div>{getPriorityBadge(issue.priority)}</div>

                        <div>{getStatusBadge(issue.status)}</div>

                        <div>
                            {issue.assignee ? (
                                <div className="flex items-center gap-2">
                                    <div className="h-7 w-7 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-700 ring-1 ring-white shadow-sm">
                                        {issue.assignee.avatar}
                                    </div>
                                    <div className="text-xs font-medium text-foreground">
                                        {issue.assignee.name}
                                    </div>
                                </div>
                            ) : (
                                <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary border border-dashed border-border hover:border-primary rounded-full px-3 py-1 transition-colors">
                                    <div className="h-4 w-4 rounded-full bg-muted flex items-center justify-center text-[10px]">+</div> Assign
                                </button>
                            )}
                        </div>

                        <div className={cn("text-xs font-bold flex items-center gap-1.5 px-2 py-1 rounded w-fit",
                            issue.sla.status === 'danger' ? 'text-red-700 bg-red-50' :
                                issue.sla.status === 'warning' ? 'text-orange-700 bg-orange-50' : 'text-green-700 bg-green-50')}>
                            {issue.sla.status === 'danger' ? <Clock size={12} /> : <CircleCheck size={12} />}
                            {issue.sla.val}
                        </div>

                        <div className="flex justify-center">
                            {issue.hasProof ? (
                                <button className="h-7 w-7 rounded-full bg-secondary/10 text-secondary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors shadow-sm">
                                    <Eye size={14} />
                                </button>
                            ) : (
                                <span className="h-1.5 w-1.5 rounded-full bg-gray-300"></span>
                            )}
                        </div>

                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors relative group/btn">
                                <Pencil size={16} />
                                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity">Edit</span>
                            </button>
                            <button className="p-2 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
                                <MoreHorizontal size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
