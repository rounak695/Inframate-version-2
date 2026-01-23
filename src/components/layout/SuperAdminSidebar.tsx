'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Globe,
    Shield,
    Layers,
    Settings,
    ChevronLeft,
    ChevronRight,
    Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SuperAdminSidebarProps {
    isCollapsed: boolean;
    toggleCollapse: () => void;
}

export default function SuperAdminSidebar({ isCollapsed, toggleCollapse }: SuperAdminSidebarProps) {
    const pathname = usePathname();

    const navItems = [
        { label: 'Command Center', href: '/command-center', icon: LayoutDashboard },
        { label: 'Campus Overview', href: '/campus-overview', icon: Globe },
        { label: 'System Analytics', href: '/system-analytics', icon: Shield },
        { label: 'Integrations', href: '/integrations', icon: Zap },
        { label: 'Bulk Operations', href: '/bulk-operations', icon: Layers },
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
                            Super Admin
                        </span>
                    )}
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto custom-scrollbar">
                {navItems.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors group relative",
                                isActive
                                    ? "bg-primary/20 text-primary"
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
                    <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-accent-foreground border border-border flex-shrink-0">
                        SA
                    </div>
                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-white truncate">Super Admin</p>
                            <p className="text-xs text-[#8A8F98] truncate">System Owner</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
}
