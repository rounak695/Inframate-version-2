'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function StudentCommunication() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="rounded-t-xl bg-card border border-border shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] overflow-hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm border border-indigo-200">
                                    PS
                                </div>
                                <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 border-2 border-background"></div>
                            </div>
                            <div className="text-left">
                                <h3 className="text-sm font-bold text-foreground">Student Communication</h3>
                                <p className="text-xs text-muted-foreground">Priya Sharma • 3 messages</p>
                            </div>
                        </div>
                        {isOpen ? <ChevronDown size={20} className="text-muted-foreground" /> : <ChevronUp size={20} className="text-muted-foreground" />}
                    </button>

                    {isOpen && (
                        <div className="border-t border-border bg-background/50 backdrop-blur-sm p-4 h-64 flex flex-col">
                            <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
                                <div className="flex justify-start">
                                    <div className="bg-muted text-foreground text-xs px-3 py-2 rounded-2xl rounded-tl-none max-w-[80%]">
                                        Hi, is anyone coming to check the outlet? I need to charge my laptop.
                                    </div>
                                </div>
                                <div className="flex justify-end">
                                    <div className="bg-primary text-white text-xs px-3 py-2 rounded-2xl rounded-tr-none max-w-[80%]">
                                        Yes, I'm on my way. Should be there in 10 mins.
                                    </div>
                                </div>
                                <div className="flex justify-start">
                                    <div className="bg-muted text-foreground text-xs px-3 py-2 rounded-2xl rounded-tl-none max-w-[80%]">
                                        Okay, thank you! The room is open.
                                    </div>
                                </div>
                            </div>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Type a message..."
                                    className="w-full rounded-full border border-border bg-background py-2.5 pl-4 pr-10 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                />
                                <button className="absolute right-1.5 top-1.5 p-1.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors">
                                    <Send size={14} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
