'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, CircleCheck, Clock, ChevronRight } from 'lucide-react';

const myIssues = [
    { id: 'ISS-101', title: 'Broken Projector in Room 301', status: 'In Progress', date: '2 days ago', priority: 'High' },
    { id: 'ISS-102', title: 'Water Leak in Restroom', status: 'Open', date: '1 day ago', priority: 'Medium' },
    { id: 'ISS-98', title: 'Wifi Connectivity Issue', status: 'Resolved', date: '5 days ago', priority: 'Low' },
];

export default function IssueList() {
    return (
        <div className="space-y-4">
            {myIssues.map((issue) => (
                <Link href={`/student-issue-detail-communication-center?id=${issue.id}`} key={issue.id} className="block group">
                    <div className="rounded-xl border border-white/20 bg-white/5 p-4 backdrop-blur-md transition-all hover:bg-white/10 hover:border-teal-500/50">
                        <div className="flex items-center justify-between">
                            <div className="flex items-start gap-4">
                                <div className={`mt-1 rounded-full p-2 ${issue.status === 'Resolved' ? 'bg-green-500/20 text-green-500' :
                                    issue.status === 'In Progress' ? 'bg-yellow-500/20 text-yellow-500' :
                                        'bg-blue-500/20 text-blue-500'
                                    }`}>
                                    {issue.status === 'Resolved' ? <CircleCheck size={20} /> :
                                        issue.status === 'In Progress' ? <Clock size={20} /> :
                                            <AlertCircle size={20} />}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white group-hover:text-teal-400 transition-colors">{issue.title}</h3>
                                    <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                                        <span>#{issue.id}</span>
                                        <span>•</span>
                                        <span>{issue.date}</span>
                                        <span>•</span>
                                        <span className={issue.priority === 'High' ? 'text-red-400' : 'text-gray-400'}>{issue.priority} Priority</span>
                                    </div>
                                </div>
                            </div>
                            <ChevronRight className="text-gray-600 group-hover:text-white transition-colors" />
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}
