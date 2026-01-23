'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    AlertCircle,
    BarChart2,
    CheckSquare,
    Settings,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminSidebarProps {
    isCollapsed: boolean;
    toggleCollapse: () => void;
}

export default function AdminSidebar({ isCollapsed, toggleCollapse }: AdminSidebarProps) {
    const pathname = usePathname();

    const navSections = [
        {
            title: 'Menu',
            items: [
                { label: 'Issue Management', href: '/issue-management', icon: AlertCircle },
                { label: 'Analytics', href: '/analytics', icon: BarChart2 },
                { label: 'Resolution Center', href: '/resolution-center', icon: CheckSquare },
            ]
        },
        {
            title: 'System',
            items: [
                { label: 'Settings', href: '/settings', icon: Settings },
            ]
        }
    ];

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-50 flex flex-col shadow-xl",
                isCollapsed ? "w-16" : "w-64"
            )}
        >
            {/* Logo */}
            <div className="h-16 flex items-center px-4 border-b border-border bg-card">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="relative h-8 w-8 flex-shrink-0">
                        <img
                            src="/inframate-shield-logo.png"
                            alt="Logo"
                            className="h-full w-full object-contain"
                        />
                    </div>
                    {!isCollapsed && (
                        <span className="font-heading font-bold text-lg text-white truncate">
                            Inframate
                        </span>
                    )}
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 py-6 px-3 space-y-6 overflow-y-auto custom-scrollbar">
                {navSections.map((section, idx) => (
                    <div key={idx}>
                        {!isCollapsed && (
                            <div className="px-3 mb-2 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                                {section.title}
                            </div>
                        )}
                        <div className="space-y-1">
                            {section.items.map((item) => {
                                const isActive = pathname.startsWith(item.href);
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
                                        title={isCollapsed ? item.label : undefined}
                                    >
                                        <item.icon size={20} className={cn("flex-shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                                        {!isCollapsed && (
                                            <span className="truncate">{item.label}</span>
                                        )}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Footer / User */}
            <div className="border-t border-border p-4 bg-card">
                <button
                    onClick={toggleCollapse}
                    className="w-full flex items-center justify-center p-2 mb-4 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                    {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>

                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-foreground border border-border flex-shrink-0">
                        AD
                    </div>
                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-white truncate">Admin User</p>
                            <p className="text-xs text-[#8A8F98] truncate">Campus Admin</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
}
