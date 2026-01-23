import { Issue } from '@/types';
import { ApiClient } from '../client';

// Map the old mock data structure to the new Issue interface if needed, 
// or update the interface. For now, we align closely.
const MOCK_ISSUES: Issue[] = [
    {
        id: 'ISS-2024-101',
        title: 'Broken Projector in Room 301',
        location: 'Academic Block A, 3rd Floor',
        status: 'In Progress',
        priority: 'High',
        createdAt: '2 days ago', // Mapping 'date' to 'createdAt'
        updatedAt: '2 days ago',
        assignedTo: 'Rajesh Kumar (IT)',
        sla: '4h remaining',
        step: 2, // Custom field for stepper
        reporterId: 'student-123',
        description: 'Projector not turning on during lectures.',
        category: 'Electronics'
    },
    {
        id: 'ISS-2024-102',
        title: 'Water Leak in Restroom',
        location: 'Hostel Block B, Ground Floor',
        status: 'Open', // Was 'Assigned' in mock, mapping to standard status if needed, or keeping loose
        priority: 'Medium',
        createdAt: '1 day ago',
        updatedAt: '1 day ago',
        assignedTo: 'Pending Assignment',
        sla: '24h remaining',
        step: 1,
        reporterId: 'student-123',
        description: 'Leaking tap.',
        category: 'Plumbing'
    },
    {
        id: 'ISS-2024-098',
        title: 'Wifi Connectivity Issue',
        location: 'Library, Reading Hall 2',
        status: 'Resolved',
        priority: 'Low',
        createdAt: '5 days ago',
        updatedAt: '5 days ago',
        assignedTo: 'Network Team',
        sla: 'Completed in 2h',
        step: 3,
        reporterId: 'student-123',
        description: 'Cannot connect to EduRoam',
        category: 'Network'
    },
];

export const IssueService = {
    getAll: async () => {
        // In real app: return ApiClient.get<Issue[]>('/issues');
        return { data: MOCK_ISSUES, status: 200 };
    },
    mockData: MOCK_ISSUES,

    create: async (data: Partial<Issue>) => {
        // In real app: return ApiClient.post<Issue>('/issues', data);
        await new Promise(resolve => setTimeout(resolve, 1000)); // Sim delay

        return {
            data: { ...data, id: `ISS-${Date.now()}` } as Issue,
            status: 201
        };
    }
};
