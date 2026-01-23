'use client';

import React, { useState } from 'react';
import SuperAdminSidebar from '@/components/layout/SuperAdminSidebar';
import { Search, Bell, Globe, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-background">
            <SuperAdminSidebar isCollapsed={isCollapsed} toggleCollapse={() => setIsCollapsed(!isCollapsed)} />

            <div
                className={cn(
                    "transition-all duration-300 min-h-screen flex flex-col",
                    isCollapsed ? "ml-16" : "ml-64"
                )}
            >
                {/* Top Action Bar */}
                <header className="sticky top-0 z-40 h-16 border-b border-border bg-card px-6 flex items-center justify-between shadow-sm">
                    {/* Left: Global Selector */}
                    <div className="flex items-center gap-4">
                        <h1 className="text-lg font-bold text-foreground hidden md:block">Inframate — Super Admin</h1>
                        <div className="h-6 w-px bg-border hidden md:block"></div>
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors">
                            <Globe size={16} className="text-muted-foreground" />
                            All Campuses
                            <ChevronDown size={14} className="text-muted-foreground" />
                        </button>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">System-Wide</span>
                            <span className="flex items-center gap-1.5 text-xs text-secondary font-bold bg-secondary/10 px-2 py-0.5 rounded-full">
                                <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                                Online
                            </span>
                        </div>
                        <div className="h-6 w-px bg-border"></div>
                        <button className="relative text-muted-foreground hover:text-foreground transition-colors">
                            <Bell size={20} />
                            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-primary border-2 border-background"></span>
                        </button>
                    </div>
                </header>

                <main className="flex-1 p-0">
                    {children}
                </main>
            </div>
        </div>
    );
}
