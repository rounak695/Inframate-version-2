import type { Metadata } from 'next';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import ChatInterface from './components/ChatInterface';

export const metadata: Metadata = {
    title: 'Issue Details - Inframate',
    description: 'View issue details and communicate with support.',
};

export default function StudentIssueDetailCommunicationCenter() {
    return (
        <div className="min-h-screen bg-background">
            <RoleBasedHeader
                role="student"
                userName="Priya Sharma"
                isOnline={true}
            />
            <main className="mx-auto max-w-5xl px-4 py-8 grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <div className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-md mb-6">
                        <div className="flex justify-between items-start">
                            <h1 className="text-xl font-bold text-white">Broken Projector in Room 301</h1>
                            <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-500 text-xs font-medium border border-yellow-500/30">In Progress</span>
                        </div>
                        <p className="mt-2 text-gray-400 text-sm">Reported on Jan 22, 2026</p>
                        <div className="mt-4 pt-4 border-t border-white/10">
                            <h4 className="text-sm font-medium text-white mb-2">Description</h4>
                            <p className="text-sm text-gray-300">The projector turns on but the display flickers constantly and sometimes goes black for a few seconds.</p>
                        </div>
                    </div>
                    <ChatInterface />
                </div>

                <div className="space-y-6">
                    <div className="rounded-xl border border-white/20 bg-white/5 p-6 backdrop-blur-md">
                        <h3 className="font-semibold text-white mb-4">Status Timeline</h3>
                        {/* Timeline Placeholder */}
                        <div className="space-y-4 border-l-2 border-white/10 pl-4 ml-2">
                            <div className="relative">
                                <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-teal-500"></div>
                                <p className="text-sm text-white">Technician Assigned</p>
                                <p className="text-xs text-gray-500">Jan 23, 10:00 AM</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-gray-600"></div>
                                <p className="text-sm text-white">Issue Reported</p>
                                <p className="text-xs text-gray-500">Jan 22, 09:30 AM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
