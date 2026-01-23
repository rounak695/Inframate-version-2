'use client';

import React from 'react';
import { PlusCircle } from 'lucide-react';
import IssueFormSection from './IssueFormSection';
import SLAInfoSidebar from './SLAInfoSidebar';

export default function StudentIssueCreation() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
            <div className="mb-8 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-white">
                    <PlusCircle size={18} />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-foreground font-heading leading-tight">Report Infrastructure Issue</h1>
                    <p className="text-sm text-muted-foreground">Submit maintenance requests and track their resolution status</p>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3 items-start">
                <div className="lg:col-span-2">
                    <IssueFormSection />
                </div>
                <div className="sticky top-6">
                    <SLAInfoSidebar />
                </div>
            </div>
        </div>
    );
}
