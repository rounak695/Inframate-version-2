'use client';

import React, { useState, useEffect } from 'react';
import PersonalStats from './components/PersonalStats';
import QuickActionFilter from './components/QuickActionFilter';
import IssueList from './components/IssueList';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

import { useFetch } from '@/hooks/useFetch';
import { IssueService } from '@/lib/api/services/issues';
import { Issue } from '@/types';
import { createClient } from '@/lib/supabase';

export default function StudentIssueTrackingDashboard() {
    const [filter, setFilter] = useState('All');
    const [issues, setIssues] = useState<Issue[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchIssues = async () => {
            try {
                const supabase = createClient();
                const { data, error } = await supabase
                    .from('issues')
                    .select(`
                        *,
                        assigned_profile:profiles!assigned_to(name)
                    `)
                    .order('created_at', { ascending: false });

                if (error) throw error;

                if (data) {
                    const mappedIssues: Issue[] = data.map((item: any) => ({
                        id: item.ticket_code || item.id.substring(0, 8),
                        title: item.title,
                        description: item.description,
                        category: item.category,
                        priority: item.priority,
                        status: item.status,
                        createdAt: new Date(item.created_at).toLocaleDateString(),
                        updatedAt: new Date(item.updated_at).toLocaleDateString(),
                        location: item.location,
                        reporterId: item.reporter_id,
                        assignedTo: item.assigned_profile?.name || 'Unassigned',
                        sla: item.sla ? String(item.sla) : undefined,
                        step: item.step ?? 0,
                    }));
                    setIssues(mappedIssues);
                }
            } catch (err: any) {
                console.error('Error fetching issues:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchIssues();
    }, []);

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
