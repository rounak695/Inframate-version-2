'use client';

import React, { useState } from 'react';
import PersonalStats from './components/PersonalStats';
import QuickActionFilter from './components/QuickActionFilter';
import IssueList from './components/IssueList';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

import { useFetch } from '@/hooks/useFetch';
import { IssueService } from '@/lib/api/services/issues';
import { Issue } from '@/types';

export default function StudentIssueTrackingDashboard() {
    const [filter, setFilter] = useState('All');
    const { data: issues, loading, error } = useFetch<Issue[]>(
        '/issues',
        {
            mockData: IssueService.mockData as Issue[],
            mockDelay: 800
        }
    );

    return (
        <div className="p-4 lg:p-8 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-foreground tracking-tight">My Dashboard</h1>
                    <p className="text-sm text-muted-foreground mt-1">Track and manage your reported infrastructure issues</p>
                </div>
                <Link
                    href="/student-issue-creation-portal"
                    className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors shadow-warm-sm"
                >
                    <PlusCircle size={18} />
                    Report Issue
                </Link>
            </div>

            <PersonalStats />

            <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-foreground">Recent Issues</h2>
                    <button className="text-xs font-bold text-primary hover:underline">View All History</button>
                </div>

                <QuickActionFilter currentFilter={filter} setFilter={setFilter} />

                {loading && (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                )}

                {error && <p className="text-red-500 text-center py-4">Failed to load issues.</p>}

                {!loading && issues && (
                    <IssueList filter={filter} issues={issues} />
                )}
            </div>
        </div>
    );
}
