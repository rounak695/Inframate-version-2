import { Task } from '@/types';
import { ApiClient } from '../client';
import { Fan, Droplets, Snowflake, Lock, Wifi, Monitor } from 'lucide-react';

const MOCK_TASKS: Task[] = [
    {
        id: '1',
        title: 'Broken Ceiling Fan in Classroom 301',
        priority: 'Urgent',
        status: 'Assigned',
        location: 'Academic Block C, 3rd Floor - Room 301',
        student: 'Priya Sharma',
        studentId: '+91 98765 43210',
        estTime: '1-2 Hours',
        assignedAgo: '2 hours ago',
        description: 'The ceiling fan in classroom 301 is making loud grinding noises and wobbling dangerously. It needs immediate attention as classes are scheduled in this room.',
        images: ['img1', 'img2'],
        materials: ['Ceiling Fan', 'Mounting Bracket', 'Screws', 'Wire Connectors'],
        icon: Fan
    },
    {
        id: '2',
        title: 'Leaking Water Tap in Girls Hostel',
        priority: 'High',
        status: 'Assigned',
        location: 'Girls Hostel Block B, 2nd Floor - Common Washroom',
        student: 'Anjali Reddy',
        studentId: '+91 98765 43211',
        estTime: '30-45 Minutes',
        assignedAgo: '4 hours ago',
        description: 'Water tap in the common washroom is continuously leaking, causing water wastage and floor flooding. Multiple students have reported dripping hazards.',
        images: ['img1'],
        materials: ['Tap Washer', 'Plumber\'s Tape', 'Wrench'],
        icon: Droplets
    },
    {
        id: '3',
        title: 'AC Not Cooling in Auditorium',
        priority: 'High',
        status: 'Assigned',
        location: 'Admin Block, Ground Floor - Main Auditorium',
        student: 'Vikram Singh',
        studentId: '+91 98765 43214',
        estTime: '2-4 Hours',
        assignedAgo: '5 hours ago',
        description: 'The central air conditioning system in the main auditorium is not cooling properly. An important seminar is scheduled for tomorrow, and the room temperature is uncomfortable.',
        images: ['img1'],
        materials: ['AC Filters', 'Refrigerant', 'Cleaning Solution'],
        icon: Snowflake
    },
    {
        id: '4',
        title: 'Broken Door Lock in Library Study Room',
        priority: 'Medium',
        status: 'In Progress',
        location: 'Central Library, 1st Floor - Study Room 4',
        student: 'Rahul Kumar',
        studentId: '+91 98765 43212',
        estTime: '1 Hour',
        assignedAgo: '6 hours ago',
        description: 'The door lock mechanism in study room 4 is jammed and students cannot lock it from inside during group study sessions. Lock needs replacement or repair.',
        images: ['img1'],
        materials: ['Door Lock', 'Screwdriver Set', 'Lubricant'],
        icon: Lock
    },
    {
        id: '5',
        title: 'Slow WiFi Connection in Cafeteria',
        priority: 'Medium',
        status: 'Completed',
        location: 'Student Center, Ground Floor - Student Cafeteria',
        student: 'Meera Nair',
        studentId: '+91 98765 43213',
        estTime: '1-2 Hours',
        assignedAgo: '2 days ago',
        description: 'WiFi connectivity in the cafeteria is unreliable with extremely slow speeds and frequent disconnects. Students are unable to access online resources during breaks.',
        images: [],
        materials: [],
        icon: Wifi
    },
    {
        id: '6',
        title: 'Dirty Windows in Computer Lab',
        priority: 'Low',
        status: 'Assigned',
        location: 'IT Block, 2nd Floor - Computer Lab 1',
        student: 'Sneha Patel',
        studentId: '+91 98765 43215',
        estTime: '2-3 Hours',
        assignedAgo: '1 day ago',
        description: 'Windows in computer lab 1 are extremely dusty inside and out, blocking light and affecting visibility of screens.',
        images: ['img1'],
        materials: ['Glass Cleaner', 'Squeegee', 'Microfiber Cloths', 'Ladder'],
        icon: Monitor
    }
];

export const TaskService = {
    getAll: async () => {
        // In real app: return ApiClient.get<Task[]>('/tasks');
        // For now, return mock data via client simulation
        return { data: MOCK_TASKS, status: 200 };
    },

    // Helper to expose mock data for useFetch options
    mockData: MOCK_TASKS,

    updateStatus: async (taskId: string, status: Task['status']) => {
        // In real app: return ApiClient.put<Task>(`/tasks/${taskId}`, { status });
        await new Promise(resolve => setTimeout(resolve, 800));

        const task = MOCK_TASKS.find(t => t.id === taskId);
        if (task) task.status = status;

        return {
            data: task || { ...MOCK_TASKS[0], status },
            status: 200
        };
    }
};
