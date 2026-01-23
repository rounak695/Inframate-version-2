import type { Metadata } from 'next';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import StudentIssueCreation from './components/StudentIssueCreation';

export const metadata: Metadata = {
    title: 'Report Issue - Inframate',
    description: 'Submit infrastructure maintenance requests and track their resolution status in real-time. Digital complaint management system for educational campuses.',
};

export default function StudentIssueCreationPortalPage() {
    return (
        <div className="min-h-screen bg-background">
            <RoleBasedHeader
                role="student"
                userName="Priya Sharma"
                isOnline={true}
            />
            <main>
                <StudentIssueCreation />
            </main>
        </div>
    );
}