'use client';

import React from 'react';
import { LayoutDashboard, Filter, ChevronDown, Download } from 'lucide-react';
import KPICards from './KPICards';
import RevenueMetrics from './RevenueMetrics';
import CampusComparisonTable from './CampusComparisonTable';
import RoleBasedHeader from '@/components/common/RoleBasedHeader';

export default function SuperAdminCommandCenter() {
    return (
        <div className="min-h-screen bg-background pb-20">
            <RoleBasedHeader role="super-admin" userName="Super Admin" isOnline={true} />

            <div className="px-4 py-8 md:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-8">
                {/* Page Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground tracking-tight">Multi-Campus Command Center</h1>
                        <p className="text-muted-foreground mt-1">Enterprise-level visibility and control across all institutional clients</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-muted/50 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                            <LayoutDashboard size={16} /> All Campuses <ChevronDown size={14} />
                        </button>
                        <div className="flex items-center gap-2 px-3 py-2 bg-background border border-border rounded-lg shadow-sm">
                            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-sm font-bold text-muted-foreground">Online</span>
                        </div>
                    </div>
                </div>

                {/* KPI Cards */}
                <KPICards />

                {/* Revenue Metrics */}
                <RevenueMetrics />

                {/* Tab Navigation & Filters */}
                <div className="space-y-4">
                    <div className="bg-muted/30 p-1.5 rounded-lg border border-border inline-flex">
                        {['Overview', 'Geographic View', 'Integrations', 'Bulk Operations'].map((tab, i) => (
                            <button
                                key={tab}
                                className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${i === 0 ? 'bg-teal-600 text-white shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-background/50'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Advanced Filters */}
                    <div className="rounded-xl border border-border bg-card p-4">
                        <div className="flex items-center justify-between cursor-pointer hover:opacity-80">
                            <div className="flex items-center gap-2 text-teal-600">
                                <Filter size={18} />
                                <span className="font-bold text-sm">Advanced Filters</span>
                            </div>
                            <ChevronDown size={18} className="text-muted-foreground" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 ml-6">No filters applied</p>
                    </div>
                </div>

                {/* Main Table */}
                <CampusComparisonTable />

            </div>

            {/* Floating Action Button for Report */}
            <div className="fixed bottom-8 right-8">
                <button className="h-14 w-14 rounded-full bg-teal-700 text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform hover:bg-teal-800">
                    <Download size={24} />
                </button>
            </div>
        </div>
    );
}
