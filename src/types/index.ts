export type UserRole = 'student' | 'staff' | 'admin' | 'super-admin';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
    campusId?: string;
}

export interface ApiResponse<T> {
    data: T;
    error?: string;
    status: number;
}

export interface Task {
    id: string;
    title: string;
    priority: 'Urgent' | 'High' | 'Medium' | 'Low';
    status: 'Assigned' | 'In Progress' | 'Completed' | 'Pending';
    location: string;
    student: string;
    studentId: string;
    estTime: string;
    assignedAgo: string;
    description: string;
    images: string[];
    materials: string[];
    icon?: React.ElementType; // For lucide icons
}

export interface Issue {
    id: string;
    title: string;
    description: string;
    category: string;
    priority: 'Low' | 'Medium' | 'High' | 'Critical' | 'Urgent'; // Added Urgent to match Task priority if needed, or map
    status: 'Open' | 'In Progress' | 'Resolved' | 'Closed' | 'Assigned' | 'Pending'; // Expanded status to match potential values
    createdAt: string;
    updatedAt: string;
    location: string;
    reporterId: string;
    images?: string[];
    assignedTo?: string;
    sla?: string;
    step?: number;
}

export type IntegrationCategory =
    | 'All'
    | 'Authentication'
    | 'Communication'
    | 'Payments'
    | 'DeOps & Infra'
    | 'Analytics'
    | 'Internal Tools';

export const INTEGRATION_CATEGORIES: IntegrationCategory[] = [
    'All',
    'Authentication',
    'Communication',
    'Payments',
    'Analytics',
    'DeOps & Infra',
    'Internal Tools'
];

export interface Integration {
    id: string;
    name: string;
    description: string;
    category: IntegrationCategory;
    status: 'connected' | 'disconnected' | 'error' | 'deprecated';
    icon: string;
    lastSync?: string;
    environment?: 'Production' | 'Staging' | 'Sandbox';
    isConfigured: boolean;
}
