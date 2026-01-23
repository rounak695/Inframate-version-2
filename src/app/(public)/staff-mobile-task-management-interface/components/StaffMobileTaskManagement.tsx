'use client';

import React from 'react';
import { useFetch } from '@/hooks/useFetch';
import { TaskService } from '@/lib/api/services/tasks';
import { Task } from '@/types';
import StatsOverview from './StatsOverview';
import FilterBar from './FilterBar';
import TaskCard from './TaskCard';



export default function StaffMobileTaskManagement() {
    const { data: tasks, loading, error } = useFetch<Task[]>(
        '/tasks',
        {
            mockData: TaskService.mockData,
            mockDelay: 1000
        }
    );

    return (
        <div className="space-y-6">
            <StatsOverview />
            <FilterBar />

            {loading && (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
            )}

            {error && (
                <div className="text-center py-10 text-red-500">
                    <p>Failed to load tasks. Please try again.</p>
                </div>
            )}

            {!loading && !error && tasks && (
                <div className="space-y-4">
                    {tasks.map(task => (
                        <TaskCard key={task.id} task={task} />
                    ))}

                    {tasks.length === 0 && (
                        <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg">
                            <p>No tasks assigned to you right now.</p>
                        </div>
                    )}
                </div>
            )}

            <div className="flex justify-center pt-4 pb-8">
                <button className="text-sm font-semibold text-primary hover:underline">Load More Tasks</button>
            </div>
        </div>
    );
}
