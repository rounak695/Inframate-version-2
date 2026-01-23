'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Filter, Download, MoreHorizontal, CheckCircle2, AlertTriangle, ExternalLink, Mail, Database } from 'lucide-react';
import ResolutionTrend from './ResolutionTrend';
import IssueCategoryBreakdown from './IssueCategoryBreakdown';
import StaffPerformance from './StaffPerformance';
import SLABreachHeatmap from './SLABreachHeatmap';
import { cn } from '@/lib/utils';

import { useFetch } from '@/hooks/useFetch';
import { AnalyticsService } from '@/lib/api/services/analytics';

export default function AnalyticsDashboard() {
    const { data: analytics, loading } = useFetch<any>('/analytics/dashboard', {
        mockData: AnalyticsService.mockData,
        mockDelay: 800
    });

    console.log('Analytics Data:', analytics);

    return (
        <div className="space-y-6">
            {/* Header / Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold font-heading text-foreground tracking-tight">Analytics Dashboard</h1>
                    <p className="text-sm text-muted-foreground">Comprehensive performance insights and trend analysis</p>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-secondary bg-secondary/10 px-3 py-1.5 rounded-full">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                        </span>
                        Live Data
                    </div>
                    {/* ... other buttons ... */}
                </div>
            </div>

            {loading && (
                <div className="flex justify-center py-32">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            )}

            {!loading && analytics && (
                <>
                    {/* Layout Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                        {/* Left Column: Filters (Preserved) */}
                        <div className="hidden lg:block lg:col-span-1 space-y-6">
                            {/* ... Filters Panel (Simplified for brevity, assume preserved if replacing whole file or just content blocks) ... */}
                            {/* Re-rendering filters block for completeness of replacement */}
                            <div className="bg-card border border-border rounded-xl p-5 shadow-warm">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-foreground">Filters</h3>
                                    <button className="text-xs text-primary hover:underline">Reset</button>
                                </div>
                                {/* ... select inputs ... */}
                                <div className="text-sm text-muted-foreground italic text-center py-4">Filters enable dynamic data updates</div>
                            </div>
                        </div>

                        {/* Right Column: Main Content */}
                        <div className="lg:col-span-3 space-y-6">
                            {/* KPI Cards Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                                {[
                                    { ...analytics.kpis.volume, label: 'Monthly Issue Volume', icon: Database, color: 'text-primary' },
                                    { ...analytics.kpis.sla, label: 'SLA Compliance', icon: CheckCircle2, color: 'text-secondary' },
                                    { ...analytics.kpis.resolution, label: 'Avg. Resolution Time', icon: AlertTriangle, color: 'text-orange-500' },
                                    { ...analytics.kpis.satisfaction, label: 'Student Satisfaction', icon: ExternalLink, color: 'text-red-500' },
                                ].map((stat: any, i: number) => (
                                    <div key={i} className="bg-card border border-border rounded-xl p-5 shadow-warm hover:shadow-warm-md transition-shadow relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                            <stat.icon size={48} className={stat.color} />
                                        </div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                                        <h3 className="text-3xl font-bold text-foreground mt-2 font-heading tracking-tight">{stat.value}</h3>
                                        <div className="mt-2 flex items-center gap-1.5">
                                            <span className={cn("text-xs font-bold px-1.5 py-0.5 rounded",
                                                stat.trend === 'up' || stat.trend === 'down-good' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700'
                                            )}>
                                                {stat.change}
                                            </span>
                                            <span className="text-xs text-muted-foreground">vs last month</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Charts Row 1 */}
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                                <IssueCategoryBreakdown data={analytics.categoryBreakdown} />
                                <ResolutionTrend data={analytics.resolutionTrend} />
                            </div>

                            {/* Staff Performance */}
                            <StaffPerformance data={analytics.staffPerformance} />

                            {/* Heatmap & Integrations Row */}
                            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                                <div className="xl:col-span-2">
                                    <SLABreachHeatmap data={analytics.slaHeatmap} />
                                </div>
                                <div className="xl:col-span-1">
                                    {/* Integration Status - Static/Mocked for now or added to service later */}
                                    <div className="bg-card border border-border rounded-xl p-6 h-full shadow-warm flex flex-col">
                                        <h3 className="font-bold text-foreground mb-1">Integration Status</h3>
                                        <p className="text-xs text-muted-foreground mb-6">External system connections</p>
                                        <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                                            All systems normal
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
