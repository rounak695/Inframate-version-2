'use client';

import React from 'react';
import { IntegrationCategory, CATEGORIES } from '../data/mock-data';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
    selectedCategory: IntegrationCategory;
    onSelectCategory: (category: IntegrationCategory) => void;
}

export default function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
    return (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {CATEGORIES.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelectCategory(category)}
                    className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
                        selectedCategory === category
                            ? "bg-[#0E1B0E] text-white shadow-md"
                            : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                >
                    {category}
                </button>
            ))}
        </div>
    );
}
