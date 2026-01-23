'use client';

import React from 'react';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import StaffTaskDetail from './components/StaffTaskDetail';

export default function StaffTaskDetailResolutionCenterPage() {
    const currentCampus = {
        name: 'Main Campus',
    };

    return (
        <div className="min-h-screen bg-background">
            <RoleBasedHeader role="staff" campusName={currentCampus.name} userName="Priya Sharma" isOnline={true} />

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <StaffTaskDetail />
            </main>
        </div>
    );
}