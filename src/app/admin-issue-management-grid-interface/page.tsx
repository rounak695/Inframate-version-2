'use client';

import React from 'react';
import FilterSidebar from './components/FilterSidebar';
import IssueDataGrid from './components/IssueDataGrid';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import CampusContextIndicator from '@/components/common/CampusContextIndicator';
import RealTimeStatusIndicator from '@/components/common/RealTimeStatusIndicator';
import QuickActionLauncher from '@/components/common/QuickActionLauncher';

export default function AdminIssueManagementGridPage() {
    return (
        <div className="flex h-screen w-full flex-col bg-background text-foreground overflow-hidden">
            <RoleBasedHeader
                role="admin"
                userName="Admin User"
                campusName="Main Campus"
                isOnline={true}
            />

            <div className="flex flex-1 overflow-hidden">
                <FilterSidebar />
                <main className="flex-1 flex flex-col min-w-0">
                    {/* Top sub-header context bar */}
                    <div className="flex items-center gap-4 border-b border-white/10 bg-white/5 px-6 py-2">
                        <CampusContextIndicator currentCampus={{ id: 'MAIN-01', name: 'Main Campus', location: 'Mumbai' }} />
                        <div className="h-4 w-px bg-white/10 mx-2"></div>
                        <RealTimeStatusIndicator status="online" showLabel={true} />
                    </div>

                    {/* Data Grid Area */}
                    <div className="flex-1 overflow-hidden relative">
                        <IssueDataGrid />
                    </div>
                </main>
            </div>

            <QuickActionLauncher role="admin" />
        </div>
    );
}