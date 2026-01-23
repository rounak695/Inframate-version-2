'use client';

import React, { useState } from 'react';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { useAuth } from '@/context/AuthContext';
import { UserRole } from '@/types';

export default function LoginForm() {
    const [role, setRole] = useState<UserRole>('student');
    const { login, isLoading } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        await login(role);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white tracking-tight">Inframate</h1>
                    <p className="text-sm text-gray-400 mt-2">Sign in to your account</p>
                </div>

                <div className="flex rounded-lg bg-black/20 p-1 mb-6">
                    {['Student', 'Staff', 'Admin', 'Super-Admin'].map((r) => (
                        <button
                            key={r}
                            onClick={() => setRole(r.toLowerCase() as UserRole)}
                            className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-all ${role === r.toLowerCase() ? 'bg-teal-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {r}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-300">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-2.5 text-gray-500" size={16} />
                            <input type="email" placeholder="name@campus.edu" className="w-full rounded-lg border border-white/10 bg-black/20 py-2 pl-9 pr-4 text-sm text-white focus:border-teal-500 focus:outline-none" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-300">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-2.5 text-gray-500" size={16} />
                            <input type="password" placeholder="••••••••" className="w-full rounded-lg border border-white/10 bg-black/20 py-2 pl-9 pr-4 text-sm text-white focus:border-teal-500 focus:outline-none" />
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 text-gray-400">
                            <input type="checkbox" className="rounded border-gray-600 bg-transparent text-teal-600 focus:ring-teal-500" />
                            Remember me
                        </label>
                        <a href="#" className="text-teal-400 hover:text-teal-300">Forgot password?</a>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex items-center justify-center gap-2 rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-all shadow-lg hover:shadow-teal-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <div className="h-5 w-5 border-2 border-white/30 border-b-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                Sign In
                                <ArrowRight size={16} />
                            </>
                        )}
                    </button>
                </form>

                <p className="mt-6 text-center text-xs text-gray-500">
                    Protected by enterprise-grade security
                </p>
            </div>
        </div>
    );
}
