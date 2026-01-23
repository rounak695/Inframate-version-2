export type IntegrationStatus = 'connected' | 'disconnected' | 'error' | 'deprecated';
export type IntegrationCategory = 
    | 'All' 
    | 'Authentication' 
    | 'Communication' 
    | 'Payments' 
    | 'DeOps & Infra' 
    | 'Analytics' 
    | 'Internal Tools';

export interface Integration {
    id: string;
    name: string;
    description: string;
    category: IntegrationCategory;
    status: IntegrationStatus;
    icon: string; // mapping to icon name or url
    lastSync?: string;
    environment?: 'Production' | 'Staging' | 'Sandbox';
    isConfigured: boolean;
}

export const CATEGORIES: IntegrationCategory[] = [
    'All',
    'Authentication',
    'Communication',
    'Payments',
    'Analytics',
    'DeOps & Infra',
    'Internal Tools'
];

export const MOCK_INTEGRATIONS: Integration[] = [
    {
        id: 'auth0',
        name: 'Auth0',
        description: 'Universal identity platform for scalable authentication.',
        category: 'Authentication',
        status: 'connected',
        icon: 'Shield',
        lastSync: '2 minutes ago',
        environment: 'Production',
        isConfigured: true
    },
    {
        id: 'google-sso',
        name: 'Google Workspace',
        description: 'Enable SSO for organization members via Google.',
        category: 'Authentication',
        status: 'connected',
        icon: 'Chrome',
        lastSync: '10 minutes ago',
        environment: 'Production',
        isConfigured: true
    },
    {
        id: 'azure-ad',
        name: 'Azure Active Directory',
        description: 'Enterprise identity service for syncing uses.',
        category: 'Authentication',
        status: 'disconnected',
        icon: 'Cloud',
        isConfigured: false
    },
    {
        id: 'common-auth',
        name: 'CommonAuth API',
        description: 'Custom internal authentication gateway.',
        category: 'Authentication',
        status: 'error',
        icon: 'Lock',
        lastSync: 'Failed 2h ago',
        environment: 'Staging',
        isConfigured: true
    },
    {
        id: 'stripe',
        name: 'Stripe',
        description: 'Payment processing for student fees and subscriptions.',
        category: 'Payments',
        status: 'connected',
        icon: 'CreditCard',
        lastSync: 'Just now',
        environment: 'Production',
        isConfigured: true
    },
    {
        id: 'razorpay',
        name: 'Razorpay',
        description: 'Domestic payment gateway integration.',
        category: 'Payments',
        status: 'disconnected',
        icon: 'Wallet',
        isConfigured: false
    },
    {
        id: 'twilio',
        name: 'Twilio',
        description: 'SMS and WhatsApp notifications gateway.',
        category: 'Communication',
        status: 'connected',
        icon: 'MessageSquare',
        lastSync: '5 hours ago',
        environment: 'Production',
        isConfigured: true
    },
    {
        id: 'sendgrid',
        name: 'SendGrid',
        description: 'Email delivery infrastructure.',
        category: 'Communication',
        status: 'connected',
        icon: 'Mail',
        lastSync: '1 hour ago',
        environment: 'Production',
        isConfigured: true
    },
    {
        id: 'slack',
        name: 'Slack',
        description: 'Team communication and alert notifications.',
        category: 'Communication',
        status: 'connected',
        icon: 'Hash',
        lastSync: '30 mins ago',
        environment: 'Production',
        isConfigured: true
    },
    {
        id: 'aws',
        name: 'AWS CloudWatch',
        description: 'Infrastructure monitoring and logs.',
        category: 'DeOps & Infra',
        status: 'connected',
        icon: 'Server',
        lastSync: '1 minute ago',
        environment: 'Production',
        isConfigured: true
    },
    {
        id: 'github',
        name: 'GitHub',
        description: 'Source code integration for automated deployments.',
        category: 'DeOps & Infra',
        status: 'disconnected',
        icon: 'Github',
        isConfigured: false
    },
    {
        id: 'mixpanel',
        name: 'Mixpanel',
        description: 'User behavior analytics and event tracking.',
        category: 'Analytics',
        status: 'deprecated',
        icon: 'BarChart2',
        lastSync: '3 months ago',
        isConfigured: true
    },
    {
        id: 'webhook-custom',
        name: 'Legacy Sync Hook',
        description: 'Custom webhook for syncing with legacy student DB.',
        category: 'Internal Tools',
        status: 'error',
        icon: 'Webhook',
        lastSync: 'Failed 1d ago',
        environment: 'Production',
        isConfigured: true
    },
    {
        id: 'biometric-sys',
        name: 'Campus Entry',
        description: 'Biometric gate entry system sync.',
        category: 'Internal Tools',
        status: 'connected',
        icon: 'Fingerprint',
        lastSync: '10 seconds ago',
        environment: 'Production',
        isConfigured: true
    }
];
