import type { Metadata } from 'next';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import CampusContextIndicator from '@/components/common/CampusContextIndicator';
import RealTimeStatusIndicator from '@/components/common/RealTimeStatusIndicator';
import QuickActionLauncher from '@/components/common/QuickActionLauncher';
import StaffMobileTaskManagement from './components/StaffMobileTaskManagement';

export const metadata: Metadata = {
    title: 'My Tasks - Inframate',
    description: 'Manage your assigned maintenance tasks with mobile-optimized interface for field operations, status updates, and proof-of-work documentation.',
};

export default function StaffMobileTaskManagementInterfacePage() {
    const currentCampus = {
        id: 'campus-001',
        name: 'Main Campus',
        location: 'Mumbai, Maharashtra',
    };

    const availableCampuses = [
        { id: 'campus-001', name: 'Main Campus', location: 'Mumbai, Maharashtra' },
        { id: 'campus-002', name: 'North Campus', location: 'Delhi, NCR' },
        { id: 'campus-003', name: 'South Campus', location: 'Bangalore, Karnataka' },
    ];

    return (
        <div className="min-h-screen bg-background">
            <RoleBasedHeader role="staff" campusName={currentCampus.name} userName="Rajesh Kumar" isOnline={true} />

            <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h1 className="font-heading text-3xl font-bold text-foreground">My Tasks</h1>
                        <p className="mt-1 font-body text-sm text-muted-foreground">
                            Manage your assigned maintenance tasks and update progress in real-time
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <CampusContextIndicator
                            currentCampus={currentCampus}
                            availableCampuses={availableCampuses}
                            showSwitcher={false}
                            compact={true}
                        />
                        <RealTimeStatusIndicator role="staff" compact={true} />
                    </div>
                </div>

                <StaffMobileTaskManagement />
            </main>

            <QuickActionLauncher role="staff" variant="floating" position="bottom-right" />
        </div>
    );
}