import React from 'react';

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#0E1B0E] text-white">
            {/* Optional: Minimal Navigation for Public Pages could go here */}
            <nav className="flex items-center justify-between px-6 py-4 absolute top-0 left-0 right-0 z-50">
                <div className="flex items-center gap-2">
                    <img src="/inframate-shield-logo.png" alt="Inframate Logo" className="h-8 w-8 object-contain" />
                    <span className="font-heading font-bold text-xl">Inframate</span>
                </div>
                <div>
                    <a href="/login" className="text-sm font-medium hover:text-[#59886B] transition-colors">Login</a>
                </div>
            </nav>
            {children}
        </div>
    );
}
