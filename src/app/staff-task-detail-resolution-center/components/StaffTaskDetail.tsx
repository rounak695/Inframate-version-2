'use client';

import React from 'react';
import TimeTracking from './TimeTracking';
import ResolutionChecklist from './ResolutionChecklist';
import ProofOfResolution from './ProofOfResolution';
import TaskDetailHeader from './TaskDetailHeader';
import ProgressDocumentation from './ProgressDocumentation';
import SystemIntegrationStatus from './SystemIntegrationStatus';
import StudentCommunication from './StudentCommunication';

export default function StaffTaskDetail() {
    return (
        <div className="pb-24"> {/* Added padding bottom for fixed footer */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Main Task Content (2/3 width) */}
                <div className="lg:col-span-2 space-y-6">
                    <TaskDetailHeader />
                    <ResolutionChecklist />
                    <ProgressDocumentation />
                </div>

                {/* Right Column: Sidebar (1/3 width) */}
                <div className="space-y-6">
                    <TimeTracking />
                    <SystemIntegrationStatus />
                    <ProofOfResolution />
                </div>
            </div>

            <StudentCommunication />
        </div>
    );
}
