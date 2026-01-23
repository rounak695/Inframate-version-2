'use client';

import React from 'react';
import FilterSidebar from './FilterSidebar';
import IssueDataGrid from './IssueDataGrid';
import { motion } from 'framer-motion';

export default function AdminIssueManagementGrid() {
    return (
        <div className="flex h-[calc(100vh-8rem)] w-full gap-6 p-6">
            <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="w-64 flex-shrink-0"
            >
                <FilterSidebar />
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex-1 overflow-hidden rounded-xl border border-white/20 bg-white/5 backdrop-blur-md shadow-lg"
            >
                <IssueDataGrid />
            </motion.div>
        </div>
    );
}
