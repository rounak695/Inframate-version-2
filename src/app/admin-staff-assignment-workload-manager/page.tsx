import type { Metadata } from 'next';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import AssignmentGrid from './components/AssignmentGrid';

export const metadata: Metadata = {
    title: 'Staff Assignment - Inframate',
    description: 'Manage staff workloads and assignments.',
};

export default function AdminStaffAssignmentWorkloadManager() {
    return (
        <div className="min-h-screen bg-background">
            <RoleBasedHeader
                role="admin"
                campusName="Main Campus"
                userName="Admin User"
                isOnline={true}
            />
            <main className="p-6 lg:p-8">
                <h1 className="mb-6 text-2xl font-bold text-white">Staff Management</h1>
                <AssignmentGrid />
            </main>
        </div>
    );
}
