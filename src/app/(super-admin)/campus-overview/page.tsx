import type { Metadata } from 'next';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';
import OnboardingForm from './components/OnboardingForm';

export const metadata: Metadata = {
    title: 'Onboarding Manager - Inframate',
    description: 'Onboard new institutional clients.',
};

export default function SuperAdminCampusOnboardingManager() {
    return (
        <div className="min-h-screen bg-background">
            <RoleBasedHeader
                role="super-admin"
                userName="Super Admin"
                isOnline={true}
            />
            <main className="p-6 lg:p-8">
                <OnboardingForm />
            </main>
        </div>
    );
}
