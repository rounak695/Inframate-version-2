'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import { usePathname } from 'next/navigation';
import { Search, Bell, HelpCircle, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function GlobalShell({ children }: { children: React.ReactNode }) {
    const [isCollapsed, setIsCollapsed] = useState(false);
    // In a real app, this would come from Auth Context. Mocking based on path for demo.
    const [userRole, setUserRole] = useState<'admin' | 'staff' | 'student' | 'super-admin'>('admin');
    const pathname = usePathname();

    useEffect(() => {
        if (pathname.includes('student')) setUserRole('student');
        else if (pathname.includes('staff')) setUserRole('staff');
        else if (pathname.includes('super-admin')) setUserRole('super-admin');
        else setUserRole('admin');
    }, [pathname]);

    const isAuthPage = pathname.includes('/login');

    if (isAuthPage) return <>{children}</>;

    return (
        <div className="min-h-screen bg-background">
            <Sidebar
                isCollapsed={isCollapsed}
                toggleCollapse={() => setIsCollapsed(!isCollapsed)}
                userRole={userRole}
            />

            <div
                className={cn(
                    "transition-all duration-300 min-h-screen flex flex-col",
                    isCollapsed ? "ml-16" : "ml-64"
                )}
            >
                {/* Top Action Bar */}
                <header className="sticky top-0 z-40 h-16 border-b border-border bg-card/80 backdrop-blur-md px-6 flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                        <button className="md:hidden" onClick={() => setIsCollapsed(!isCollapsed)}>
                            <Menu size={20} className="text-muted-foreground" />
                        </button>

                        {/* Global Search */}
                        <div className="relative w-full max-w-md hidden md:block">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search issues, staff, or locations..."
                                className="h-10 w-full rounded-lg bg-muted/50 pl-10 pr-4 text-sm outline-none ring-offset-background focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-foreground/70"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="text-muted-foreground hover:text-foreground transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500 border border-card"></span>
                        </button>
                        <button className="text-muted-foreground hover:text-foreground transition-colors">
                            <HelpCircle size={20} />
                        </button>
                        <div className="h-8 w-[1px] bg-border mx-2"></div>
                        <div className="flex items-center gap-2">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-bold text-foreground">Global Status</p>
                                <p className="text-[10px] text-green-500 font-bold">● Operational</p>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-0">
                    {children}
                </main>
            </div>
        </div>
    );
}
