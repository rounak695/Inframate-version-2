
export const AnalyticsService = {
    getDashboardData: async () => {
        // In real app: return ApiClient.get('/analytics/dashboard');

        await new Promise(resolve => setTimeout(resolve, 1000));

        return {
            data: {
                kpis: {
                    volume: { value: '1,247', change: '+12.5%', trend: 'up' },
                    sla: { value: '94.2%', change: '+3.1%', trend: 'up' },
                    resolution: { value: '18.5h', change: '-5.3%', trend: 'down-good' },
                    satisfaction: { value: '4.6/5', change: '+5.2%', trend: 'up' },
                },
                resolutionTrend: [
                    { name: 'Jan', avg: 14, target: 14 },
                    { name: 'Feb', avg: 13, target: 14 },
                    { name: 'Mar', avg: 12.5, target: 14 },
                    { name: 'Apr', avg: 13, target: 14 },
                    { name: 'May', avg: 12, target: 14 },
                    { name: 'Jun', avg: 12.2, target: 14 },
                ],
                categoryBreakdown: [
                    { name: 'Electrical', value: 27, color: '#14b8a6' },
                    { name: 'Plumbing', value: 23, color: '#3b82f6' },
                    { name: 'Carpentry', value: 16, color: '#22c55e' },
                    { name: 'HVAC', value: 12, color: '#f97316' },
                    { name: 'IT Infra', value: 22, color: '#ef4444' },
                ],
                slaHeatmap: [
                    [2, 5, 2, 1],
                    [1, 3, 4, 2],
                    [0, 2, 1, 0],
                    [3, 6, 4, 2],
                    [1, 2, 2, 1],
                ],
                staffPerformance: [
                    { name: 'Rajesh Kumar', resolved: 85, pending: 12 },
                    { name: 'Priya Sharma', resolved: 95, pending: 8 },
                    { name: 'Amit Patel', resolved: 78, pending: 15 },
                    { name: 'Sneha Reddy', resolved: 88, pending: 9 },
                ]
            },
            status: 200
        };
    },

    // Default/Mock export for useFetch options if needed
    mockData: {
        kpis: {
            volume: { value: '1,247', change: '+12.5%', trend: 'up' },
            sla: { value: '94.2%', change: '+3.1%', trend: 'up' },
            resolution: { value: '18.5h', change: '-5.3%', trend: 'down-good' },
            satisfaction: { value: '4.6/5', change: '+5.2%', trend: 'up' },
        },
        resolutionTrend: [
            { name: 'Jan', avg: 14, target: 14 },
            { name: 'Feb', avg: 13, target: 14 },
            { name: 'Mar', avg: 12.5, target: 14 },
            { name: 'Apr', avg: 13, target: 14 },
            { name: 'May', avg: 12, target: 14 },
            { name: 'Jun', avg: 12.2, target: 14 },
        ],
        categoryBreakdown: [
            { name: 'Electrical', value: 27, color: '#14b8a6' },
            { name: 'Plumbing', value: 23, color: '#3b82f6' },
            { name: 'Carpentry', value: 16, color: '#22c55e' },
            { name: 'HVAC', value: 12, color: '#f97316' },
            { name: 'IT Infra', value: 22, color: '#ef4444' },
        ],
        slaHeatmap: [
            [2, 5, 2, 1],
            [1, 3, 4, 2],
            [0, 2, 1, 0],
            [3, 6, 4, 2],
            [1, 2, 2, 1],
        ],
        staffPerformance: [
            { name: 'Rajesh Kumar', resolved: 85, pending: 12 },
            { name: 'Priya Sharma', resolved: 95, pending: 8 },
            { name: 'Amit Patel', resolved: 78, pending: 15 },
            { name: 'Sneha Reddy', resolved: 88, pending: 9 },
        ]
    },

    getCommandCenterData: async () => {
        // In real app: return ApiClient.get('/analytics/command-center');
        await new Promise(resolve => setTimeout(resolve, 1000));
        return { data: AnalyticsService.mockCommandCenterData, status: 200 };
    },

    mockCommandCenterData: {
        kpis: [
            { label: 'Total Active Users', value: '45,892', trend: '+12.5% from last week', trendPositive: true, iconName: 'Users', iconColor: 'text-teal-600', bgColor: 'bg-teal-50', checkColor: 'bg-teal-500' },
            { label: 'System-Wide SLA', value: '94.2%', trend: '+2.1% from last week', trendPositive: true, iconName: 'Clock', iconColor: 'text-emerald-600', bgColor: 'bg-emerald-50', checkColor: 'bg-emerald-500' },
            { label: 'Active Campuses', value: '127', trend: '+8 from last week', trendPositive: true, iconName: 'Building2', iconColor: 'text-blue-600', bgColor: 'bg-blue-50', checkColor: 'bg-blue-500' },
            { label: 'API Response Time', value: '142ms', trend: '-18ms from last week', trendPositive: true, iconName: 'Zap', iconColor: 'text-indigo-600', bgColor: 'bg-indigo-50', checkColor: 'bg-indigo-500' },
        ],
        revenueMetrics: [
            { label: 'Monthly Revenue', value: '42.5L', trend: '+18.2% vs last month' },
            { label: 'Avg Revenue/Campus', value: '33,465', trend: '+12.5% vs last month' },
            { label: 'Annual Recurring', value: '5.1Cr', trend: '+24.8% vs last month' },
            { label: 'Cost Savings', value: '18.7L', trend: '+31.2% vs last month' },
        ],
        campusComparison: [
            { id: 1, name: 'VIT Vellore', location: 'Vellore, Tamil Nadu', issues: '1,432', active: '103 active', trend: 'down', resolution: 92.8, time: 23.6, rating: 4.4, cost: '980', sla: '91.5%', slaStatus: 'warning' },
            { id: 2, name: 'IIT Bangalore', location: 'Bangalore, Karnataka', issues: '1,356', active: '38 active', trend: 'up', resolution: 97.2, time: 16.8, rating: 4.8, cost: '780', sla: '98.5%', slaStatus: 'good' },
            { id: 3, name: 'IIT Delhi', location: 'New Delhi, India', issues: '1,247', active: '43 active', trend: 'up', resolution: 96.5, time: 18.2, rating: 4.7, cost: '850', sla: '97.8%', slaStatus: 'good' },
            { id: 4, name: 'IIT Mumbai', location: 'Mumbai, Maharashtra', issues: '1,189', active: '62 active', trend: 'flat', resolution: 94.8, time: 20.5, rating: 4.6, cost: '920', sla: '95.2%', slaStatus: 'good' },
            { id: 5, name: 'BITS Pilani', location: 'Pilani, Rajasthan', issues: '1,145', active: '46 active', trend: 'up', resolution: 96.0, time: 17.5, rating: 4.7, cost: '800', sla: '97.1%', slaStatus: 'good' },
            { id: 6, name: 'IIT Madras', location: 'Chennai, Tamil Nadu', issues: '1,098', active: '71 active', trend: 'down', resolution: 93.5, time: 22.1, rating: 4.5, cost: '950', sla: '92.8%', slaStatus: 'warning' },
            { id: 7, name: 'NIT Warangal', location: 'Warangal, Telangana', issues: '923', active: '53 active', trend: 'flat', resolution: 94.3, time: 21.0, rating: 4.5, cost: '890', sla: '94.7%', slaStatus: 'warning' },
            { id: 8, name: 'NIT Trichy', location: 'Tiruchirappalli, Tamil Nadu', issues: '876', active: '43 active', trend: 'up', resolution: 95.1, time: 19.3, rating: 4.6, cost: '820', sla: '96.2%', slaStatus: 'good' },
        ]
    }
};
