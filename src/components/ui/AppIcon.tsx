'use client';

import React from 'react';
import { icons } from 'lucide-react';

interface AppIconProps {
    icon: keyof typeof icons;
    size?: number;
    className?: string;
}

export default function AppIcon({ icon, size = 24, className = '' }: AppIconProps) {
    const LucideIcon = icons[icon];

    if (!LucideIcon) {
        console.warn(`Icon "${icon}" not found in lucide-react`);
        return null;
    }

    return <LucideIcon size={size} className={className} />;
}