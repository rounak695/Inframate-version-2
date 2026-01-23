'use client';

import React, { useState, useMemo } from 'react';
import { Search, Plus } from 'lucide-react';
import IntegrationStats from './IntegrationStats';
import CategoryFilter from './CategoryFilter';
import IntegrationCard from './IntegrationCard';
import IntegrationConfigPanel from './IntegrationConfigPanel';
import { MOCK_INTEGRATIONS, Integration, IntegrationCategory } from '../data/mock-data';

export default function IntegrationsDashboard() {
    const [selectedCategory, setSelectedCategory] = useState<IntegrationCategory>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
    const [isConfigOpen, setIsConfigOpen] = useState(false);

    // Filter Logic
    const filteredIntegrations = useMemo(() => {
        return MOCK_INTEGRATIONS.filter(item => {
            const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    // Stats Logic
    const stats = useMemo(() => {
        return {
            total: MOCK_INTEGRATIONS.length,
            active: MOCK_INTEGRATIONS.filter(i => i.status === 'connected').length,
            failed: MOCK_INTEGRATIONS.filter(i => i.status === 'error' || i.status === 'disconnected').length,
            custom: MOCK_INTEGRATIONS.filter(i => i.category === 'Internal Tools').length
        };
    }, []);

    const handleConfigure = (integration: Integration) => {
        setSelectedIntegration(integration);
        setIsConfigOpen(true);
    };

    return (
        <div className="space-y-8 pb-20">
            {/* Header / Actions - Kept minimal as Title is in Page Header or above */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search integrations..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#59886B]/50 focus:border-[#59886B] transition-all"
                    />
                </div>

                <button className="flex items-center gap-2 px-4 py-2.5 bg-[#0E1B0E] text-white rounded-lg text-sm font-bold hover:bg-[#1F2E23] transition-colors shadow-sm">
                    <Plus size={18} />
                    Request Integration
                </button>
            </div>

            {/* Stats */}
            <IntegrationStats {...stats} />

            {/* Main Content Area */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-900">Available Integrations</h3>
                    <span className="text-sm text-gray-500">{filteredIntegrations.length} results</span>
                </div>

                {/* Categories */}
                <CategoryFilter
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />

                {/* Grid */}
                {filteredIntegrations.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredIntegrations.map((integration) => (
                            <IntegrationCard
                                key={integration.id}
                                integration={integration}
                                onConfigure={handleConfigure}
                                onToggleStatus={() => { }}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                        <p className="text-gray-500 font-medium">No integrations found matching your criteria.</p>
                        <button
                            onClick={() => { setSelectedCategory('All'); setSearchQuery('') }}
                            className="mt-2 text-[#59886B] font-bold text-sm hover:underline"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>

            {/* Slide-over Panel */}
            {isConfigOpen && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={() => setIsConfigOpen(false)}></div>
            )}
            <IntegrationConfigPanel
                integration={selectedIntegration}
                isOpen={isConfigOpen}
                onClose={() => setIsConfigOpen(false)}
            />
        </div>
    );
}
