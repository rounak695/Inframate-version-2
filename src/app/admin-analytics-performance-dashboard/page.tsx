'use client';

import React from 'react';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import AnalyticsDashboard from './components/AnalyticsDashboard';

export default function AdminAnalyticsPage() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
            <RoleBasedHeader role="admin" userName="Admin User" isOnline={true} />

            <main className="p-4 lg:p-6 mb-12 max-w-[1600px] mx-auto">
                <AnalyticsDashboard />
            </main>
        </div>
    );
}