'use client';

import React, { useState } from 'react';
import PersonalStats from './components/PersonalStats';
import QuickActionFilter from './components/QuickActionFilter';
import IssueList from './components/IssueList';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function StudentIssueTrackingDashboard() {
    const [filter, setFilter] = useState('All');

    return (
        <div className="p-6 lg:p-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-foreground tracking-tight">My Dashboard</h1>
                    <p className="text-sm text-muted-foreground mt-1">Track and manage your reported infrastructure issues</p>
                </div>
                <Link
                    href="/student-issue-creation-portal"
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors shadow-sm"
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
                <IssueList filter={filter} />
            </div>
        </div>
    );
}
