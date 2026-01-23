'use client';

import React, { useState } from 'react';
import { Zap, Droplets, Armchair, Wind, Wifi, ShieldCheck, Sparkles, MoreHorizontal, Flag, MapPin, AlignLeft, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import ImageUploadSection from './ImageUploadSection';
import TipsSection from './TipsSection';

import { useRouter } from 'next/navigation';
import { useSubmit } from '@/hooks/useSubmit';
import { IssueService } from '@/lib/api/services/issues';
// import { toast } from 'sonner';

export default function IssueFormSection() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedPriority, setSelectedPriority] = useState<string>('Low');
    const [selectedCampus, setSelectedCampus] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        location: '',
        description: ''
    });

    const { submit, loading, error, success } = useSubmit(IssueService.create, {
        onSuccess: () => {
            // In a real app we might show a toast here
            setTimeout(() => {
                router.push('/student-issue-tracking-dashboard');
            }, 1500);
        }
    });

    const handleSubmit = async () => {
        if (!selectedCampus || selectedCampus === 'Select your campus location') {
            alert('Please select a campus location');
            return;
        }
        if (!selectedCategory) {
            alert('Please select an issue category');
            return;
        }
        if (!formData.title || !formData.location || !formData.description) {
            alert('Please fill in all required fields');
            return;
        }

        await submit({
            category: selectedCategory,
            priority: selectedPriority as any,
            title: formData.title,
            location: formData.location,
            description: formData.description
        });
    };

    const categories = [
        { id: 'electrical', label: 'Electrical Issues', icon: Zap },
        { id: 'plumbing', label: 'Plumbing & Water', icon: Droplets },
        { id: 'furniture', label: 'Furniture & Fixtures', icon: Armchair },
        { id: 'hvac', label: 'HVAC & Ventilation', icon: Wind },
        { id: 'network', label: 'Network & IT', icon: Wifi },
        { id: 'safety', label: 'Safety & Security', icon: ShieldCheck },
        { id: 'cleaning', label: 'Cleaning & Sanitation', icon: Sparkles },
        { id: 'other', label: 'Other Issues', icon: MoreHorizontal },
    ];

    const priorities = [
        { id: 'Low', label: 'Low', icon: Flag },
        { id: 'Medium', label: 'Medium', icon: Flag },
        { id: 'High', label: 'High', icon: Flag },
        { id: 'Critical', label: 'Critical', icon: Flag },
    ];

    return (
        <div className="space-y-6">
            {/* Campus Location */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-warm-sm">
                <label className="mb-3 block text-sm font-bold text-foreground flex items-center gap-2">
                    <MapPin size={16} className="text-primary" /> Campus Location <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                    <select
                        value={selectedCampus}
                        onChange={e => setSelectedCampus(e.target.value)}
                        className="w-full h-12 appearance-none rounded-lg border border-border bg-background px-4 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
                    >
                        <option>Select your campus location</option>
                        <option>Main Academic Block</option>
                        <option>Student Hostel A</option>
                        <option>Library Complex</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-4 text-muted-foreground pointer-events-none" size={16} />
                </div>
            </div>

            {/* Issue Category & Priority */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-warm-sm space-y-8">
                {/* Categories */}
                <div>
                    <label className="mb-4 block text-sm font-bold text-foreground flex items-center gap-2">
                        <Zap size={16} className="text-primary" /> Issue Category <span className="text-destructive">*</span>
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={cn(
                                    "flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all text-center h-28 touch-manipulation",
                                    selectedCategory === cat.id
                                        ? "border-primary bg-primary/5 text-primary shadow-sm"
                                        : "border-border bg-background text-muted-foreground hover:bg-muted hover:border-primary/50"
                                )}
                            >
                                <cat.icon size={24} className={cn(selectedCategory === cat.id ? "text-primary" : "text-muted-foreground")} />
                                <span className="text-xs font-semibold">{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Priority */}
                <div>
                    <label className="mb-4 block text-sm font-bold text-foreground flex items-center gap-2">
                        <Flag size={16} className="text-primary" /> Priority Level <span className="text-destructive">*</span>
                    </label>
                    <div className="grid grid-cols-4 gap-3">
                        {priorities.map((p) => (
                            <button
                                key={p.id}
                                onClick={() => setSelectedPriority(p.id)}
                                className={cn(
                                    "flex flex-col md:flex-row items-center justify-center gap-2 py-3 rounded-lg border text-xs font-bold transition-all h-12 touch-manipulation",
                                    selectedPriority === p.id
                                        ? p.id === 'Critical'
                                            ? "bg-destructive/10 border-destructive text-destructive shadow-sm"
                                            : "bg-secondary/10 border-secondary text-secondary shadow-sm"
                                        : "bg-background border-border text-muted-foreground hover:bg-muted"
                                )}
                            >
                                <p.icon size={14} fill={selectedPriority === p.id ? "currentColor" : "none"} />
                                <span className="hidden md:inline">{p.label}</span>
                                <span className="md:hidden">{p.label.slice(0, 1)}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>


            {/* Text Inputs */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-warm-sm space-y-6">
                {error && (
                    <div className="p-4 bg-destructive/10 text-destructive rounded-lg text-sm border border-destructive/20 font-medium">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="p-4 bg-secondary/10 text-secondary rounded-lg text-sm border border-secondary/20 font-medium">
                        Issue submitted successfully! Redirecting...
                    </div>
                )}

                <div>
                    <label className="mb-2 block text-sm font-bold text-foreground flex items-center gap-2">
                        <span className="h-5 w-5 flex items-center justify-center rounded-sm bg-primary/10 text-primary text-[10px] font-bold">T</span> Issue Title <span className="text-destructive">*</span>
                    </label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Brief summary of the issue (e.g., Broken ceiling fan in Room 301)"
                        className="w-full h-12 rounded-lg border border-border bg-background px-4 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-foreground flex items-center gap-2">
                        <MapPin size={16} className="text-primary" /> Specific Location <span className="text-destructive">*</span>
                    </label>
                    <input
                        type="text"
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                        placeholder="Room number, floor, building section"
                        className="w-full h-12 rounded-lg border border-border bg-background px-4 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground"
                    />
                </div>

                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-bold text-foreground flex items-center gap-2">
                            <AlignLeft size={16} className="text-primary" /> Detailed Description <span className="text-destructive">*</span>
                        </label>
                        <span className={cn("text-[10px] font-bold", formData.description.length > 500 ? "text-destructive" : "text-muted-foreground")}>
                            {formData.description.length}/500
                        </span>
                    </div>
                    <textarea
                        rows={6}
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Provide detailed information about the issue, when it started, and any relevant context..."
                        className="w-full p-4 rounded-lg border border-border bg-background text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground resize-none"
                    />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-border">
                    <button
                        disabled={loading || success}
                        className="w-full sm:w-auto flex-1 h-12 rounded-lg border border-border bg-background px-6 text-sm font-bold text-foreground hover:bg-muted transition-colors disabled:opacity-50"
                    >
                        Save as Draft
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || success}
                        className="w-full sm:w-auto flex-1 h-12 rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground hover:opacity-90 transition-all shadow-warm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        {loading ? 'Submitting...' : (
                            <>
                                <Sparkles size={18} className="group-hover:animate-pulse" /> Submit Issue
                            </>
                        )}
                    </button>
                </div>
            </div>

            <ImageUploadSection />
            <TipsSection />
        </div>
    );
}
