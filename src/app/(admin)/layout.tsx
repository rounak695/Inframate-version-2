'use client';

import React, { useState } from 'react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import { Search, Bell, Building } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-background">
            <AdminSidebar isCollapsed={isCollapsed} toggleCollapse={() => setIsCollapsed(!isCollapsed)} />

            <div
                className={cn(
                    "transition-all duration-300 min-h-screen flex flex-col",
                    isCollapsed ? "ml-16" : "ml-64"
                )}
            >
                {/* Top Action Bar */}
                <header className="sticky top-0 z-40 h-16 border-b border-border bg-card px-6 flex items-center justify-between shadow-sm">
                    {/* Left: Admin Title */}
                    <div className="flex items-center gap-4">
                        <h1 className="text-lg font-bold text-foreground hidden md:block">Inframate — Admin Dashboard</h1>
                        <div className="h-6 w-px bg-border hidden md:block"></div>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-lg text-sm font-medium text-foreground">
                            <Building size={16} className="text-muted-foreground" />
                            Main Campus
                        </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5 text-xs text-secondary font-bold bg-secondary/10 px-2 py-0.5 rounded-full">
                                <span className="h-1.5 w-1.5 rounded-full bg-secondary"></span>
                                Online
                            </span>
                        </div>
                        <div className="h-6 w-px bg-border"></div>
                        {/* Search */}
                        <div className="relative w-64 hidden lg:block">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="h-9 w-full rounded-lg bg-muted/50 pl-9 pr-4 text-xs outline-none border border-transparent focus:border-primary focus:bg-background transition-all placeholder:text-muted-foreground"
                            />
                        </div>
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
