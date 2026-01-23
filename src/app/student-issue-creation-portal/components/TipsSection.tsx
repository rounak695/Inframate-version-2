'use client';

import React from 'react';
import { Lightbulb } from 'lucide-react';

export default function TipsSection() {
    return (
        <div className="rounded-xl bg-muted/30 p-4 border border-border mt-4">
            <div className="flex items-start gap-3">
                <div className="mt-0.5">
                    <Lightbulb size={18} className="text-orange-500 fill-orange-500" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-foreground mb-1">Tips for better documentation:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1 list-disc pl-4">
                        <li>Capture clear, well-lit photos of the issue</li>
                        <li>Include context (room number, location markers)</li>
                        <li>Show multiple angles if helpful</li>
                        <li>Images will be automatically compressed for faster upload</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
