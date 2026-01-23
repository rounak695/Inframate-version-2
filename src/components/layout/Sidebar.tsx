'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    ClipboardList,
    BarChart2,
    ListTodo,
    FileText,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Shield,
    Users,
    HardHat
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
    isCollapsed: boolean;
    toggleCollapse: () => void;
    userRole?: 'admin' | 'staff' | 'student' | 'super-admin';
}

export default function Sidebar({ isCollapsed, toggleCollapse, userRole = 'admin' }: SidebarProps) {
    const pathname = usePathname();

    const navItems = [
        {
            role: ['admin', 'super-admin'],
            label: 'Command Center',
            href: '/admin-operations-command-dashboard',
            icon: LayoutDashboard
        },
        {
            role: ['student'],
            label: 'My Dashboard',
            href: '/student-issue-tracking-dashboard',
            icon: LayoutDashboard
        },
        {
            role: ['staff'],
            label: 'Task Board',
            href: '/staff-mobile-task-management-interface',
            icon: ListTodo
        },
        {
            role: ['admin', 'super-admin'],
            label: 'Issue Management',
            href: '/admin-issue-management-grid-interface',
            icon: ClipboardList
        },
        {
            role: ['student'],
            label: 'Report Issue',
            href: '/student-issue-creation-portal',
            icon: ClipboardList
        },
        {
            role: ['admin', 'super-admin'],
            label: 'Analytics',
            href: '/admin-analytics-performance-dashboard',
            icon: BarChart2
        },
        {
            role: ['super-admin'],
            label: 'System Analytics',
            href: '/super-admin-system-analytics-intelligence-hub',
            icon: Shield
        },
        {
            role: ['admin', 'staff'],
            label: 'Resolution Center',
            href: '/staff-task-detail-resolution-center',
            icon: HardHat
        },
        {
            role: ['admin', 'super-admin', 'staff', 'student'],
            label: 'Settings',
            href: '/settings',
            icon: Settings
        },
    ];

    const filteredItems = navItems.filter(item => item.role.includes(userRole));

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-50 flex flex-col",
                isCollapsed ? "w-16" : "w-64"
            )}
        >
            {/* Logo Section */}
            <div className="h-16 flex items-center px-4 border-b border-border">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="relative h-8 w-8 flex-shrink-0 transition-transform hover:scale-105">
                        <img
                            src="/inframate-shield-logo.png"
                            alt="Logo"
                            className="h-full w-full object-contain drop-shadow-md"
                        />
                    </div>
                    {!isCollapsed && (
                        <span className="font-heading font-bold text-lg text-foreground truncate">
                            Inframate
                        </span>
                    )}
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 py-6 px-2 space-y-1 overflow-y-auto">
                <div className="px-2 mb-2 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    {!isCollapsed ? 'Main Menu' : 'Menu'}
                </div>

                {filteredItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors group relative",
                                isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <item.icon size={20} className={cn("flex-shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                            {!isCollapsed && (
                                <span className="truncate">{item.label}</span>
                            )}
                            {isCollapsed && (
                                <div className="absolute left-full ml-2 w-max rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-md group-hover:opacity-100 z-50 pointer-events-none">
                                    {item.label}
                                </div>
                            )}
                        </Link>
                    )
                })}
            </nav>

            {/* Collapse Toggle */}
            <button
                onClick={toggleCollapse}
                className="mx-3 mb-2 p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground flex justify-center transition-colors"
            >
                {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>

            {/* User Profile */}
            <div className="border-t border-border p-4">
                <div className="flex items-center gap-3">
                    <div className={cn("h-9 w-9 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground border border-border flex-shrink-0")}>
                        {userRole.slice(0, 2).toUpperCase()}
                    </div>
                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-foreground truncate">User Name</p>
                            <p className="text-xs text-muted-foreground truncate capitalize">{userRole.replace('-', ' ')}</p>
                        </div>
                    )}
                    {!isCollapsed && (
                        <button className="text-muted-foreground hover:text-destructive transition-colors">
                            <LogOut size={18} />
                        </button>
                    )}
                </div>
            </div>
        </aside>
    );
}
