'use client';

import React from 'react';
import { User, Bell, Shield, Database, Mail, Globe } from 'lucide-react';

export default function SettingsPage() {
    return (
        <div className="p-6 lg:p-8 max-w-[1600px] mx-auto space-y-8">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-[#0E1B0E] tracking-tight">System Settings</h1>
                <p className="text-sm text-[#8A8F98] mt-1">Manage platform configuration, roles, and preferences</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Settings */}
                <div className="md:col-span-2 space-y-6">
                    <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-4 border-b border-[#E5E7EB] pb-4 mb-6">
                            <div className="h-10 w-10 rounded-full bg-[#FF7433]/10 flex items-center justify-center text-[#FF7433]">
                                <User size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-[#0E1B0E]">Profile Information</h2>
                                <p className="text-xs text-[#8A8F98]">Update your account details and profile</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-[#0E1B0E] mb-2">Full Name</label>
                                <input type="text" defaultValue="Admin User" className="w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F9] p-3 text-sm text-[#0E1B0E] outline-none focus:border-[#FF7433] transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-[#0E1B0E] mb-2">Email Address</label>
                                <input type="email" defaultValue="admin@inframate.edu" className="w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F9] p-3 text-sm text-[#0E1B0E] outline-none focus:border-[#FF7433] transition-colors" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-[#0E1B0E] mb-2">Role</label>
                                <input type="text" defaultValue="System Administrator" disabled className="w-full rounded-lg border border-[#E5E7EB] bg-[#F6F7F9] p-3 text-sm text-[#8A8F98] cursor-not-allowed" />
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button className="px-6 py-2 bg-[#0E1B0E] text-white rounded-lg text-sm font-bold hover:bg-[#4B5A4B] transition-colors">Save Changes</button>
                        </div>
                    </div>

                    <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                        <div className="flex items-center gap-4 border-b border-[#E5E7EB] pb-4 mb-6">
                            <div className="h-10 w-10 rounded-full bg-[#59886B]/10 flex items-center justify-center text-[#59886B]">
                                <Bell size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-[#0E1B0E]">Notifications</h2>
                                <p className="text-xs text-[#8A8F98]">Manage how you receive alerts</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {['Email Alerts for Critical Issues', 'Weekly Performance Reports', 'New Staff Registration Alerts'].map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-[#E5E7EB] bg-[#F6F7F9]">
                                    <span className="text-sm font-bold text-[#0E1B0E]">{item}</span>
                                    <div className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${idx === 0 ? 'bg-[#59886B]' : 'bg-[#E5E7EB]'}`}>
                                        <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform ${idx === 0 ? 'translate-x-4' : ''}`}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Settings Navigation */}
                <div className="space-y-6">
                    <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
                        <h3 className="text-sm font-bold text-[#8A8F98] uppercase tracking-wider mb-4">Configurations</h3>
                        <div className="space-y-2">
                            {[
                                { label: 'Security & Access', icon: Shield },
                                { label: 'Data Management', icon: Database },
                                { label: 'Email Templates', icon: Mail },
                                { label: 'Global Preferences', icon: Globe },
                            ].map((item, idx) => (
                                <button key={idx} className="w-full flex items-center gap-3 p-3 rounded-lg text-sm font-bold text-[#0E1B0E] hover:bg-[#F6F7F9] transition-colors">
                                    <item.icon size={18} className="text-[#8A8F98]" /> {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
