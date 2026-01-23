'use client';

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, Search, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import RealTimeStatusIndicator from './RealTimeStatusIndicator';
import CampusContextIndicator from './CampusContextIndicator';
import { cn } from '@/lib/utils';

interface HeaderProps {
    role: 'student' | 'staff' | 'admin' | 'super-admin' | string;
    userName?: string;
    isOnline?: boolean;
    campusName?: string;
}

export default function RoleBasedHeader({ role, userName = 'User', isOnline = true }: HeaderProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();

    // Role based navigation links
    const navLinks = {
        student: [
            { label: 'My Issues', href: '/student-issue-tracking-dashboard' },
            { label: 'New Issue', href: '/student-issue-creation-portal' },
        ],
        staff: [
            { label: 'My Tasks', href: '/staff-mobile-task-management-interface' },
            { label: 'Resolution Center', href: '/staff-task-detail-resolution-center' },
        ],
        admin: [
            { label: 'Analytics', href: '/admin-analytics-performance-dashboard' },
            { label: 'Issue Management', href: '/admin-issue-management-grid-interface' },
            { label: 'Operations', href: '/admin-operations-command-dashboard' },
            { label: 'Staff Workload', href: '/admin-staff-assignment-workload-manager' },
        ],
        'super-admin': [
            { label: 'Command Center', href: '/super-admin-multi-campus-command-center' },
            { label: 'Intelligence Hub', href: '/super-admin-system-analytics-intelligence-hub' },
            { label: 'Onboarding', href: '/super-admin-campus-onboarding-manager' },
        ]
    };

    const links = navLinks[role as keyof typeof navLinks] || [];

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl shadow-warm-sm transition-all duration-300">
            <div className="flex h-16 items-center justify-between px-4 lg:px-6">
                {/* Left Section: Logo & Context */}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 cursor-pointer group" onClick={() => router.push('/')}>
                        <div className="relative h-8 w-8 transition-transform group-hover:scale-105">
                            <img
                                src="/inframate-shield-logo.png"
                                alt="Inframate Logo"
                                className="h-full w-full object-contain drop-shadow-md"
                            />
                        </div>
                        <span className="hidden text-xl font-heading font-bold text-foreground tracking-tight lg:block group-hover:text-primary transition-colors">
                            Inframate
                        </span>
                    </div>

                    {role === 'super-admin' && <div className="hidden md:block"><CampusContextIndicator /></div>}
                </div>

                {/* Middle Section: Navigation (Desktop) */}
                <nav className="hidden md:flex items-center gap-8">
                    {links.map(link => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground transition-all hover:text-primary hover:-translate-y-0.5"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Right Section: User & Actions */}
                <div className="flex items-center gap-4">
                    <button className="relative rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                        <Bell size={20} />
                        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive ring-2 ring-background"></span>
                    </button>

                    <div className="hidden items-center gap-3 border-l border-border pl-4 lg:flex">
                        <div className="text-right">
                            <p className="text-sm font-medium text-foreground">{userName}</p>
                            <div className="flex justify-end">
                                <RealTimeStatusIndicator status={isOnline ? 'online' : 'offline'} showLabel compact />
                            </div>
                        </div>
                        <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-foreground ring-2 ring-background shadow-sm">
                            {userName.charAt(0)}
                        </div>
                        <button onClick={() => router.push('/login')} className="ml-2 text-muted-foreground hover:text-destructive transition-colors">
                            <LogOut size={16} />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMenuOpen && (
                <div className="border-b border-border bg-background px-4 py-4 lg:hidden animate-in slide-in-from-top-2">
                    <div className="flex flex-col gap-4">
                        {links.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                        <div className="border-t border-border pt-4 mt-2">
                            <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-foreground">
                                    {userName.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-foreground">{userName}</p>
                                    <p className="text-xs text-muted-foreground capitalize">{role}</p>
                                </div>
                                <button onClick={() => router.push('/login')} className="ml-auto text-destructive text-xs font-medium">Sign Out</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}