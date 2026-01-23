import type { Metadata } from 'next';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import GlobalAnalytics from './components/GlobalAnalytics';

export const metadata: Metadata = {
    title: 'Intelligence Hub - Inframate',
    description: 'Global system analytics and intelligence.',
};

export default function SuperAdminSystemAnalyticsIntelligenceHub() {
    return (
        <div className="min-h-screen bg-background">
            <RoleBasedHeader
                role="super-admin"
                userName="Super Admin"
                isOnline={true}
            />
            <main className="p-6 lg:p-8">
                <h1 className="mb-6 text-2xl font-bold text-white">System Intelligence Hub</h1>
                <GlobalAnalytics />
            </main>
        </div>
    );
}
