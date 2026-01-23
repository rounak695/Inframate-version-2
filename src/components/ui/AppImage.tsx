'use client';

import React from 'react';
import Image, { ImageProps } from 'next/image';
import { cn } from '@/lib/utils';

// Helper for cn if not exists, though usually it's in @/lib/utils
// If utils doesn't exist, I'll assume simple string concat or create it.
// For now, I'll inline a simple join if I can't check utils.
// Actually, I should create utils too if it's missing.

interface AppImageProps extends ImageProps {
    wrapperClassName?: string;
}

export default function AppImage({ className, wrapperClassName, alt, ...props }: AppImageProps) {
    // Simple className merger fallback if cn is missing in imports (assumed handled by project setup or I will create utils next)
    return (
        <div className={`relative overflow-hidden ${wrapperClassName || ''}`}>
            <Image
                className={`object-cover transition-all duration-300 ${className || ''}`}
                alt={alt}
                {...props}
            />
        </div>
    );
}