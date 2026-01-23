'use client';

import React, { useState } from 'react';
import SuperAdminSidebar from '@/components/layout/SuperAdminSidebar';
import { Search, Bell, Globe, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-[#F6F7F9]">
            <SuperAdminSidebar isCollapsed={isCollapsed} toggleCollapse={() => setIsCollapsed(!isCollapsed)} />

            <div
                className={cn(
                    "transition-all duration-300 min-h-screen flex flex-col",
                    isCollapsed ? "ml-16" : "ml-64"
                )}
            >
                {/* Top Action Bar */}
                <header className="sticky top-0 z-40 h-16 border-b border-[#E5E7EB] bg-white px-6 flex items-center justify-between shadow-sm">
                    {/* Left: Global Selector */}
                    <div className="flex items-center gap-4">
                        <h1 className="text-lg font-bold text-[#0E1B0E] hidden md:block">Inframate — Super Admin</h1>
                        <div className="h-6 w-px bg-[#E5E7EB] hidden md:block"></div>
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-[#F6F7F9] rounded-lg text-sm font-medium text-[#0E1B0E] hover:bg-[#E5E7EB] transition-colors">
                            <Globe size={16} className="text-[#8A8F98]" />
                            All Campuses
                            <ChevronDown size={14} className="text-[#8A8F98]" />
                        </button>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-sm text-[#8A8F98]">
                            <span className="font-medium text-[#0E1B0E]">System-Wide</span>
                            <span className="flex items-center gap-1.5 text-xs text-[#59886B] font-bold bg-[#59886B]/10 px-2 py-0.5 rounded-full">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#59886B]"></span>
                                Online
                            </span>
                        </div>
                        <div className="h-6 w-px bg-[#E5E7EB]"></div>
                        <button className="relative text-[#8A8F98] hover:text-[#0E1B0E] transition-colors">
                            <Bell size={20} />
                            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#FF7433] border-2 border-white"></span>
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
