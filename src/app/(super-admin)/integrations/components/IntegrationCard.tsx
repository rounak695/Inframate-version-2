'use client';

import React from 'react';
import { Integration } from '@/types';
import {
    Shield, Chrome, Cloud, Lock, CreditCard, Wallet,
    MessageSquare, Mail, Hash, Server, Github, BarChart2,
    Webhook, Fingerprint, ExternalLink, Settings, XCircle, CheckCircle, AlertOctagon, Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Helper to map string icon names to Lucide components
const IconMap: Record<string, React.ElementType> = {
    Shield, Chrome, Cloud, Lock, CreditCard, Wallet,
    MessageSquare, Mail, Hash, Server, Github, BarChart2,
    Webhook, Fingerprint
};

interface IntegrationCardProps {
    integration: Integration;
    onConfigure: (integration: Integration) => void;
    onToggleStatus: (id: string) => void;
}

export default function IntegrationCard({ integration, onConfigure, onToggleStatus }: IntegrationCardProps) {
    const Icon = IconMap[integration.icon] || Webhook;

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'connected': return 'text-green-600 bg-green-50 border-green-200';
            case 'disconnected': return 'text-gray-500 bg-gray-50 border-gray-200';
            case 'error': return 'text-red-600 bg-red-50 border-red-200';
            case 'deprecated': return 'text-orange-600 bg-orange-50 border-orange-200';
            default: return 'text-gray-500 bg-gray-50 border-gray-200';
        }
    };

    const statusStyles = getStatusColor(integration.status);

    return (
        <div className="group relative bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center">
                    <Icon size={24} className="text-gray-700" />
                </div>
                <div className={cn("px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5", statusStyles)}>
                    {integration.status === 'connected' && <CheckCircle size={12} />}
                    {integration.status === 'error' && <XCircle size={12} />}
                    {integration.status === 'deprecated' && <AlertOctagon size={12} />}
                    <span className="capitalize">{integration.status}</span>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{integration.name}</h3>
                <p className="text-sm text-gray-500 line-clamp-2">{integration.description}</p>

                {integration.lastSync && (
                    <div className="flex items-center gap-1.5 mt-3 text-xs text-gray-400">
                        <Clock size={12} />
                        <span>Synced {integration.lastSync}</span>
                    </div>
                )}
            </div>

            {/* Footer / Actions */}
            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                {integration.isConfigured ? (
                    <button
                        onClick={() => onConfigure(integration)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                    >
                        <Settings size={14} />
                        Configure
                    </button>
                ) : (
                    <button
                        onClick={() => onConfigure(integration)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#0E1B0E] text-white text-sm font-medium hover:bg-[#1F2E23] transition-colors shadow-sm"
                    >
                        <ExternalLink size={14} />
                        Connect
                    </button>
                )}

                {/* Optional secondary action if needed, for now just the primary button takes full width or split */}
            </div>

            {/* Highlight border on hover */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#59886B]/20 rounded-xl pointer-events-none transition-colors"></div>
        </div>
    );
}
