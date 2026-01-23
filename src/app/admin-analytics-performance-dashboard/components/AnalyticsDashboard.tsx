'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Filter, Download, MoreHorizontal, CheckCircle2, AlertTriangle, ExternalLink, Mail, Database } from 'lucide-react';
import ResolutionTrend from './ResolutionTrend';
import IssueCategoryBreakdown from './IssueCategoryBreakdown';
import StaffPerformance from './StaffPerformance';
import SLABreachHeatmap from './SLABreachHeatmap';
import { cn } from '@/lib/utils';

export default function AnalyticsDashboard() {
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
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-sm font-medium shadow-sm">
                        <Calendar size={14} /> Last 30 Days
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium shadow-md">
                        <Filter size={14} /> Filters
                    </button>
                </div>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* Left Column: Filters & Presets (Desktop) - Hidden on mobile if needed, or make collapsable */}
                <div className="hidden lg:block lg:col-span-1 space-y-6">
                    {/* Filters Panel */}
                    <div className="bg-card border border-border rounded-xl p-5 shadow-warm">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-foreground">Filters</h3>
                            <button className="text-xs text-primary hover:underline">Reset</button>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date Range</label>
                                <select className="w-full bg-muted/50 border border-input text-foreground text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all">
                                    <option>Last 30 Days</option>
                                    <option>This Month</option>
                                    <option>Last Quarter</option>
                                    <option>Year to Date</option>
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Campus</label>
                                <select className="w-full bg-muted/50 border border-input text-foreground text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all">
                                    <option>All Campuses</option>
                                    <option>North Campus</option>
                                    <option>South Campus</option>
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Department</label>
                                <select className="w-full bg-muted/50 border border-input text-foreground text-sm rounded-lg p-2.5 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all">
                                    <option>All Departments</option>
                                    <option>Electrical</option>
                                    <option>Plumbing</option>
                                    <option>IT Infrastructure</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-border">
                            <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all shadow-md">Apply Filters</button>
                        </div>
                    </div>

                    {/* Export Data */}
                    <div className="bg-card border border-border rounded-xl p-5 shadow-warm">
                        <h3 className="font-bold text-foreground mb-4">Export Data</h3>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 hover:border-primary/30 transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded bg-red-50 text-red-600 flex items-center justify-center">
                                        <Download size={16} />
                                    </div>
                                    <div className="text-left">
                                        <div className="text-sm font-medium text-foreground group-hover:text-primary">PDF Report</div>
                                        <div className="text-xs text-muted-foreground">Comprehensive charts</div>
                                    </div>
                                </div>
                                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                            </button>

                            <button className="w-full flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 hover:border-primary/30 transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded bg-green-50 text-green-600 flex items-center justify-center">
                                        <Database size={16} />
                                    </div>
                                    <div className="text-left">
                                        <div className="text-sm font-medium text-foreground group-hover:text-primary">Excel Data</div>
                                        <div className="text-xs text-muted-foreground">Raw data format</div>
                                    </div>
                                </div>
                            </button>
                        </div>

                        <div className="mt-4 flex items-center gap-2">
                            <input type="checkbox" id="schedule" className="rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
                            <label htmlFor="schedule" className="text-xs text-muted-foreground font-medium cursor-pointer">Schedule Monthly Export</label>
                        </div>
                    </div>
                </div>

                {/* Right Column: Main Content */}
                <div className="lg:col-span-3 space-y-6">
                    {/* KPI Cards Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                        {[
                            { label: 'Monthly Issue Volume', value: '1,247', change: '+12.5%', trend: 'up', icon: Database, color: 'text-primary' },
                            { label: 'SLA Compliance', value: '94.2%', change: '+3.1%', trend: 'up', icon: CheckCircle2, color: 'text-secondary' },
                            { label: 'Avg. Resolution Time', value: '18.5h', change: '-5.3%', trend: 'down-good', icon: AlertTriangle, color: 'text-orange-500' },
                            { label: 'Student Satisfaction', value: '4.6/5', change: '+5.2%', trend: 'up', icon: ExternalLink, color: 'text-red-500' },
                        ].map((stat, i) => (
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
                        <IssueCategoryBreakdown />
                        <ResolutionTrend />
                    </div>

                    {/* Staff Performance */}
                    <StaffPerformance />

                    {/* Heatmap & Integrations Row */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                        <div className="xl:col-span-2">
                            <SLABreachHeatmap />
                        </div>
                        <div className="xl:col-span-1">
                            {/* Integration Status */}
                            <div className="bg-card border border-border rounded-xl p-6 h-full shadow-warm flex flex-col">
                                <h3 className="font-bold text-foreground mb-1">Integration Status</h3>
                                <p className="text-xs text-muted-foreground mb-6">External system connections</p>

                                <div className="space-y-6 flex-1">
                                    {[
                                        { name: 'External Reporting', status: 'Connected', time: '2 mins ago', icon: ExternalLink },
                                        { name: 'Automated Backup', status: 'Connected', time: '15 mins ago', icon: Database },
                                        { name: 'Email Notification', status: 'Connected', time: '1 min ago', icon: Mail },
                                    ].map((integration, i) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <div className="mt-1 h-8 w-8 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                                                <CheckCircle2 size={16} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <p className="text-sm font-semibold text-foreground">{integration.name}</p>
                                                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{integration.status}</span>
                                                </div>
                                                <p className="text-xs text-muted-foreground mt-0.5">Last sync: {integration.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 pt-4 border-t border-border flex items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                                    <span className="text-xs font-medium text-muted-foreground">All Systems Operational</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
