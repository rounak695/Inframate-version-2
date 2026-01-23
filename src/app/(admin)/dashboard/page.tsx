import type { Metadata } from 'next';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import OperationsDashboard from './components/OperationsDashboard';
import QuickActionLauncher from '@/components/common/QuickActionLauncher';

export const metadata: Metadata = {
    title: 'Operations Command - Inframate',
    description: 'Daily operational overview for infrastructure management.',
};

export default function AdminOperationsCommandDashboard() {
    return (
        <div className="min-h-screen bg-background">
            <RoleBasedHeader
                role="admin"
                campusName="Main Campus"
                userName="Admin User"
                isOnline={true}
            />
            <main className="p-6 lg:p-8">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-white">Operations Command</h1>
                    <p className="text-gray-400">Real-time overview of maintenance operations.</p>
                </div>
                <OperationsDashboard />

                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                    <div className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-md h-64">
                        <h3 className="font-semibold text-white">Live Technician Activity</h3>
                        <div className="flex h-full items-center justify-center text-gray-500">Map Visualization Placeholder</div>
                    </div>
                    <div className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-md h-64">
                        <h3 className="font-semibold text-white">Recent Urgent Requests</h3>
                        <div className="mt-4 space-y-3">
                            <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border-l-4 border-red-500">
                                <span className="text-sm text-white">Power Outage - Block B</span>
                                <span className="text-xs text-gray-400">10 mins ago</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border-l-4 border-yellow-500">
                                <span className="text-sm text-white">Elevator Stuck - Floor 3</span>
                                <span className="text-xs text-gray-400">45 mins ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <QuickActionLauncher role="admin" variant="floating" position="bottom-right" />
        </div>
    );
}
