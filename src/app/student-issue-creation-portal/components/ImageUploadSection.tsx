'use client';

import React from 'react';
import { CloudUpload, FileText } from 'lucide-react';

export default function ImageUploadSection() {
    return (
        <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <div className="p-1 rounded bg-muted text-muted-foreground">
                        <FileText size={14} />
                    </div>
                    Upload Images <span className="text-xs font-normal text-muted-foreground ml-1">[Optional, max 5 images]</span>
                </h3>
                <span className="text-xs text-muted-foreground">0/5 uploaded</span>
            </div>

            <div className="rounded-xl border-2 border-dashed border-border bg-card p-10 text-center hover:border-teal-500 hover:bg-muted/10 transition-colors cursor-pointer group">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600 group-hover:scale-110 transition-transform">
                    <CloudUpload size={28} />
                </div>
                <h4 className="font-bold text-foreground mb-1">Drop images here or click to upload</h4>
                <p className="text-xs text-muted-foreground mb-4">Supports JPG, PNG, WebP up to 5MB each</p>

                <button className="rounded-lg bg-teal-700 px-6 py-2 text-sm font-semibold text-white hover:bg-teal-800 transition-colors shadow-sm">
                    Browse Files
                </button>
            </div>
        </div>
    );
}
