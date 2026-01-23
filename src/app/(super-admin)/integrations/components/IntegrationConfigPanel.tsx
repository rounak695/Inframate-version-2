'use client';

import React, { useState } from 'react';
import { Integration } from '../data/mock-data';
import { X, Save, RefreshCw, Trash2, ExternalLink, CheckCircle } from 'lucide-react';

interface IntegrationConfigPanelProps {
    integration: Integration | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function IntegrationConfigPanel({ integration, isOpen, onClose }: IntegrationConfigPanelProps) {
    const [activeTab, setActiveTab] = useState<'settings' | 'logs' | 'permissions'>('settings');
    const [isLoading, setIsLoading] = useState(false);

    if (!integration) return null;

    return (
        <div
            className={`fixed inset-y-0 right-0 w-full md:w-[600px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between bg-gray-50/50">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{integration.name} Configuration</h2>
                    <p className="text-sm text-gray-500 mt-1">{integration.description}</p>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 rounded-lg hover:bg-gray-200 text-gray-500 transition-colors"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Tabs */}
            <div className="px-6 border-b border-gray-200 flex gap-6">
                {['settings', 'logs', 'permissions'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`py-4 text-sm font-medium capitalize border-b-2 transition-colors ${activeTab === tab
                                ? 'border-[#0E1B0E] text-[#0E1B0E]'
                                : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {activeTab === 'settings' && (
                    <div className="space-y-6">
                        {/* Status Card */}
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`h-2.5 w-2.5 rounded-full ${integration.status === 'connected' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                <span className="font-medium text-gray-700 capitalize">{integration.status}</span>
                            </div>
                            <button className="text-sm text-blue-600 font-medium hover:underline">
                                Test Connection
                            </button>
                        </div>

                        {/* Form Fields */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">API Key / Client ID</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#59886B] focus:border-transparent transition-all font-mono text-sm"
                                    placeholder="Enter API Key"
                                    defaultValue={integration.isConfigured ? "sk_live_51Mz..." : ""}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Client Secret</label>
                                <input
                                    type="password"
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#59886B] focus:border-transparent transition-all font-mono text-sm"
                                    placeholder="••••••••••••••••"
                                    defaultValue={integration.isConfigured ? "dummy-secret" : ""}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Webhook URL</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        readOnly
                                        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-gray-500 font-mono text-sm"
                                        value="https://api.inframate.com/hooks/v1/listener"
                                    />
                                    <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                                        <RefreshCw size={16} className="text-gray-600" />
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Use this URL in the provider's dashboard.</p>
                            </div>

                            <div className="flex items-center justify-between py-3 border-t border-gray-100">
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium text-gray-700">Environment</span>
                                    <span className="text-xs text-gray-500">Toggle between Sandbox and Production</span>
                                </div>
                                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[#0E1B0E]">
                                    <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'logs' && (
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold text-gray-900">Recent Activity</h3>
                        <div className="space-y-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex gap-3 p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-colors">
                                    <div className="mt-1">
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-900">Sync completed successfully</p>
                                        <p className="text-xs text-gray-500">2024-05-20 14:3{i}:00 • 200 OK</p>
                                    </div>
                                    <span className="text-xs font-mono text-gray-400">12ms</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'permissions' && (
                    <div className="text-center py-10 text-gray-500">
                        <Lock size={48} className="mx-auto mb-4 text-gray-300" />
                        <p>Permission scope settings coming soon.</p>
                    </div>
                )}
            </div>

            {/* Footer Buttons */}
            <div className="p-6 border-t border-gray-200 bg-gray-50/50 flex items-center justify-between gap-4">
                {integration.status !== 'disconnected' && (
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-sm font-medium transition-colors">
                        <Trash2 size={16} /> Disconnect
                    </button>
                )}
                <div className="flex gap-3 ml-auto">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-white text-sm font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#0E1B0E] text-white hover:bg-[#1F2E23] text-sm font-bold shadow-lg shadow-green-900/10 transition-all">
                        <Save size={16} />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
