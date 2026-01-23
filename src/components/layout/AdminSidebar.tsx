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
                "fixed left-0 top-0 h-screen bg-[#0E1B0E] border-r border-[#1F2E23] transition-all duration-300 z-50 flex flex-col shadow-xl",
                isCollapsed ? "w-16" : "w-64"
            )}
        >
            {/* Logo */}
            <div className="h-16 flex items-center px-4 border-b border-[#1F2E23] bg-[#0E1B0E]">
                <div className="flex items-center gap-3 overflow-hidden">
                    <div className="h-8 w-8 rounded-lg bg-[#FF7433] flex items-center justify-center text-white font-bold flex-shrink-0">
                        IM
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
                            <div className="px-3 mb-2 text-[10px] font-bold text-[#8A8F98] uppercase tracking-wider">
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
                                                ? "bg-[#59886B]/20 text-[#59886B]"
                                                : "text-[#8A8F98] hover:bg-[#FFFFFF]/5 hover:text-white"
                                        )}
                                        title={isCollapsed ? item.label : undefined}
                                    >
                                        <item.icon size={20} className={cn("flex-shrink-0", isActive ? "text-[#59886B]" : "text-[#8A8F98] group-hover:text-white")} />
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
            <div className="border-t border-[#1F2E23] p-4 bg-[#0E1B0E]">
                <button
                    onClick={toggleCollapse}
                    className="w-full flex items-center justify-center p-2 mb-4 rounded-lg text-[#8A8F98] hover:bg-[#FFFFFF]/5 hover:text-white transition-colors"
                >
                    {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>

                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-[#4B5A4B] flex items-center justify-center text-xs font-bold text-white border border-[#1F2E23] flex-shrink-0">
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
