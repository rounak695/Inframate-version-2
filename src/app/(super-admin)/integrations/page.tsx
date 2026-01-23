import type { Metadata } from 'next';
import IntegrationsDashboard from './components/IntegrationsDashboard';

export const metadata: Metadata = {
    title: 'Integrations - Super Admin | Inframate',
    description: 'Manage third-party integrations, API connections, and system-wide webhooks.',
};

export default function IntegrationsPage() {
    return (
        <div className="bg-[#F6F7F9] min-h-screen">
            <div className="px-4 py-8 md:px-6 lg:px-8 max-w-[1600px] mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-[#0E1B0E] tracking-tight">Integrations & API Connections</h1>
                    <p className="text-gray-500 mt-2">Manage all external services, authentications, and data pipelines connected to the platform.</p>
                </div>

                <IntegrationsDashboard />
            </div>
        </div>
    );
}
