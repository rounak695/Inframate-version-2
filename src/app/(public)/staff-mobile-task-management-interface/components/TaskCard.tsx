'use client';

import React from 'react';
import { Clock, MapPin, User, Wrench, ChevronRight, Play, CheckCircle2, AlertTriangle, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import AppImage from '@/components/ui/AppImage';

// Define Interface locally or import if shared
import { Task } from '@/types';

import { useSubmit } from '@/hooks/useSubmit';
import { TaskService } from '@/lib/api/services/tasks';

export default function TaskCard({ task, onUpdate }: { task: Task, onUpdate?: () => void }) {

    const { submit, loading } = useSubmit(
        async (newStatus: Task['status']) => TaskService.updateStatus(task.id, newStatus),
        {
            onSuccess: () => {
                if (onUpdate) onUpdate();
            }
        }
    );

    const handleAction = async () => {
        if (task.status === 'Assigned') {
            await submit('In Progress');
        } else if (task.status === 'In Progress') {
            await submit('Completed');
        }
    };

    // Priority Badge Styles
    const getPriorityStyle = (prio: string) => {
        switch (prio) {
            case 'Urgent': return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400';
            case 'High': return 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400';
            case 'Medium': return 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400';
            case 'Low': return 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-400';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const isUrgent = (task.priority as string) === 'Urgent' || (task.priority as string) === 'Critical' || task.priority === 'High';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="group rounded-xl border border-border bg-card p-5 shadow-warm hover:shadow-warm-lg transition-all"
        >
            {/* ... Header & Body Omitted for Brevity ... */}
            {/* Duplicate Header to ensure component integrity if not using a smart merge, 
                But for REPLACE block, I must assume I'm replacing the whole component or contiguous block. 
                I will include the whole render to be safe or target carefully.
                
                Actually, the instruction was to replace the WHOLE component or a large chunk 
                to insert the hook. I will target from `export default` down.
            */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                    <div className={cn("mt-1 p-2 rounded-lg bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors", isUrgent && "bg-red-50 text-red-600 group-hover:bg-red-100")}>
                        {task.icon ? <task.icon size={20} /> : <Wrench size={20} />}
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-foreground font-heading leading-tight">{task.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase", getPriorityStyle(task.priority))}>
                                {task.priority}
                            </span>
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded border bg-muted text-muted-foreground border-border uppercase">
                                {task.status}
                            </span>
                        </div>
                    </div>
                </div>
                <button className="text-muted-foreground hover:text-primary">
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin size={14} className="text-primary" />
                    <span>{task.location}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <User size={14} className="text-secondary" />
                    <span>{task.student} ({task.studentId})</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock size={14} className="text-blue-500" />
                    <span>Est: {task.estTime} • Assigned {task.assignedAgo}</span>
                </div>
            </div>

            {/* Description */}
            <p className="text-sm text-foreground mb-4 leading-relaxed">
                {task.description}
            </p>

            {/* Images & Details */}
            <div className="flex gap-3 mb-4 overflow-x-auto pb-2">
                {task.images && task.images.map((img, i) => (
                    <div key={i} className="h-16 w-16 rounded-lg bg-muted border border-border shrink-0 flex items-center justify-center overflow-hidden">
                        <div className="w-full h-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-xs text-gray-400">Img {i + 1}</div>
                    </div>
                ))}
            </div>

            {/* Required Materials */}
            <div className="mb-5">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Wrench size={10} /> Required Materials
                </p>
                <div className="flex flex-wrap gap-2">
                    {task.materials?.map(mat => (
                        <span key={mat} className="px-2 py-1 rounded-md bg-muted text-xs text-foreground border border-border font-medium">
                            {mat}
                        </span>
                    ))}
                </div>
            </div>

            {/* Actions Footer */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">

                <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background text-sm font-semibold text-foreground hover:bg-muted transition-colors">
                    <Eye size={16} /> View Details
                </button>

                {task.status === 'Completed' ? (
                    <button className="flex items-center gap-2 px-6 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors shadow-md cursor-default">
                        <CheckCircle2 size={16} /> Completed
                    </button>
                ) : (
                    <button
                        onClick={handleAction}
                        disabled={loading}
                        className={cn(
                            "flex items-center gap-2 px-6 py-2 rounded-lg text-white text-sm font-semibold transition-all shadow-md active:scale-95 disabled:opacity-70 disabled:cursor-wait",
                            task.status === 'In Progress' ? "bg-blue-600 hover:bg-blue-700" : "bg-teal-600 hover:bg-teal-700"
                        )}>
                        {loading ? (
                            <div className="h-4 w-4 border-2 border-white/30 border-b-white rounded-full animate-spin"></div>
                        ) : (
                            task.status === 'In Progress' ? <CheckCircle2 size={16} /> : <Play size={16} fill="currentColor" />
                        )}
                        {task.status === 'In Progress' ? 'Mark Complete' : 'Start Task'}
                    </button>
                )}
            </div>
        </motion.div>
    );
}
