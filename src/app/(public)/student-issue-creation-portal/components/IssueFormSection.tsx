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
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <label className="mb-3 block text-sm font-bold text-foreground flex items-center gap-2">
                    <MapPin size={16} /> Campus Location <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                    <select
                        value={selectedCampus}
                        onChange={e => setSelectedCampus(e.target.value)}
                        className="w-full appearance-none rounded-lg border border-border bg-background p-3 text-sm text-foreground focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all cursor-pointer"
                    >
                        <option>Select your campus location</option>
                        <option>Main Academic Block</option>
                        <option>Student Hostel A</option>
                        <option>Library Complex</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-3.5 text-muted-foreground pointer-events-none" size={16} />
                </div>
            </div>

            {/* Issue Category & Priority */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm space-y-8">
                {/* Categories */}
                <div>
                    <label className="mb-4 block text-sm font-bold text-foreground flex items-center gap-2">
                        <Zap size={16} /> Issue Category <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={cn(
                                    "flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all text-center h-24",
                                    selectedCategory === cat.id
                                        ? "border-amber-500 bg-amber-50/50 text-amber-700 shadow-sm"
                                        : "border-border bg-background text-muted-foreground hover:bg-muted hover:border-gray-300"
                                )}
                            >
                                <cat.icon size={20} className={cn(selectedCategory === cat.id ? "text-amber-600" : "text-gray-400")} />
                                <span className="text-[10px] font-semibold">{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Priority */}
                <div>
                    <label className="mb-4 block text-sm font-bold text-foreground flex items-center gap-2">
                        <Flag size={16} /> Priority Level <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-3 overflow-x-auto pb-1">
                        {priorities.map((p) => (
                            <button
                                key={p.id}
                                onClick={() => setSelectedPriority(p.id)}
                                className={cn(
                                    "flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg border text-xs font-bold transition-all whitespace-nowrap",
                                    selectedPriority === p.id
                                        ? p.id === 'Critical'
                                            ? "bg-red-50 border-red-200 text-red-600 shadow-sm"
                                            : "bg-teal-50 border-teal-200 text-teal-700 shadow-sm"
                                        : "bg-background border-border text-muted-foreground hover:bg-muted"
                                )}
                            >
                                <p.icon size={12} fill={selectedPriority === p.id ? "currentColor" : "none"} />
                                {p.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>


            {/* Text Inputs */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm space-y-6">
                {error && (
                    <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm border border-red-200">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="p-3 bg-green-100 text-green-700 rounded-lg text-sm border border-green-200">
                        Issue submitted successfully! Redirecting...
                    </div>
                )}

                <div>
                    <label className="mb-2 block text-sm font-bold text-foreground flex items-center gap-2">
                        <span className="h-4 w-4 flex items-center justify-center rounded-sm bg-muted text-[10px]">T</span> Issue Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Brief summary of the issue (e.g., Broken ceiling fan in Room 301)"
                        className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all placeholder:text-muted-foreground"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-bold text-foreground flex items-center gap-2">
                        <MapPin size={14} /> Specific Location <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                        placeholder="Room number, floor, building section (e.g., Room 301, 3rd Floor, Block A)"
                        className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all placeholder:text-muted-foreground"
                    />
                </div>

                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-bold text-foreground flex items-center gap-2">
                            <AlignLeft size={14} /> Detailed Description <span className="text-red-500">*</span>
                        </label>
                        <span className={cn("text-[10px] font-bold", formData.description.length > 500 ? "text-red-500" : "text-muted-foreground")}>
                            {formData.description.length}/500
                        </span>
                    </div>
                    <textarea
                        rows={6}
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Provide detailed information about the issue, when it started, and any relevant context..."
                        className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all placeholder:text-muted-foreground resize-none"
                    />
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <button
                        disabled={loading || success}
                        className="flex-1 rounded-lg border border-border bg-background py-3 text-sm font-bold text-foreground hover:bg-muted transition-colors disabled:opacity-50"
                    >
                        Save as Draft
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || success}
                        className="flex-1 rounded-lg bg-teal-700 py-3 text-sm font-bold text-white hover:bg-teal-800 transition-colors shadow-md flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Submitting...' : (
                            <>
                                <Sparkles size={16} /> Submit Issue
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
