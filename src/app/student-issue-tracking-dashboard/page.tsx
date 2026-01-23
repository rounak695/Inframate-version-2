import type { Metadata } from 'next';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import IssueList from './components/IssueList';

export const metadata: Metadata = {
    title: 'My Issues - Inframate',
    description: 'Track the status of your submitted infrastructure issues.',
};

export default function StudentIssueTrackingDashboard() {
    return (
        <div className="min-h-screen bg-background">
            <RoleBasedHeader
                role="student"
                userName="Priya Sharma"
                isOnline={true}
            />
            <main className="mx-auto max-w-4xl px-4 py-8">
                <h1 className="mb-6 text-2xl font-bold text-white">My Reported Issues</h1>
                <IssueList />
            </main>
        </div>
    );
}
