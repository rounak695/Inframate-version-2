import type { Metadata } from 'next';
import SuperAdminCommandCenter from './components/SuperAdminCommandCenter';

export const metadata: Metadata = {
    title: 'Multi-Campus Command Center - Inframate',
    description: 'Enterprise-level visibility and control across all institutional clients with comprehensive analytics, system monitoring, and bulk operations management for super administrators.',
};

export default function SuperAdminCommandCenterPage() {
    return <SuperAdminCommandCenter />;
}