'use client';

import React from 'react';
import { Upload, Building } from 'lucide-react';

export default function OnboardingForm() {
    return (
        <div className="mx-auto max-w-2xl rounded-xl border border-white/20 bg-white/5 p-8 backdrop-blur-md">
            <h2 className="mb-6 text-xl font-bold text-white flex items-center gap-2">
                <Building className="text-teal-500" />
                New Campus Onboarding
            </h2>

            <form className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-300">Institution Name</label>
                        <input type="text" className="w-full rounded-lg border border-white/10 bg-black/20 p-3 text-white focus:border-teal-500 focus:outline-none" />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-300">Campus Code</label>
                        <input type="text" className="w-full rounded-lg border border-white/10 bg-black/20 p-3 text-white focus:border-teal-500 focus:outline-none" />
                    </div>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-300">Admin Email</label>
                    <input type="email" className="w-full rounded-lg border border-white/10 bg-black/20 p-3 text-white focus:border-teal-500 focus:outline-none" />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-300">Contract Plan</label>
                    <select className="w-full rounded-lg border border-white/10 bg-black/20 p-3 text-white focus:border-teal-500 focus:outline-none">
                        <option>Standard</option>
                        <option>Premium</option>
                        <option>Enterprise</option>
                    </select>
                </div>

                <div className="rounded-lg border-2 border-dashed border-gray-600 p-6 text-center hover:bg-white/5 hover:border-teal-500 transition-colors">
                    <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                        <Upload size={20} className="text-white" />
                    </div>
                    <p className="text-sm font-medium text-white">Upload Brand Assets</p>
                    <p className="text-xs text-gray-400">Logo, Colors, Config JSON</p>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <button type="button" className="rounded-lg px-6 py-2 text-sm font-medium text-white hover:bg-white/10">Cancel</button>
                    <button type="submit" className="rounded-lg bg-teal-600 px-6 py-2 text-sm font-medium text-white hover:bg-teal-700">Create Campus</button>
                </div>
            </form>
        </div>
    );
}
