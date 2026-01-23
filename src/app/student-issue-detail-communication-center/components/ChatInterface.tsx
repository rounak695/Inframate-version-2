'use client';

import React from 'react';
import { Send, User } from 'lucide-react';

export default function ChatInterface() {
    return (
        <div className="flex h-[600px] flex-col rounded-xl border border-white/20 bg-white/5 backdrop-blur-md">
            <div className="border-b border-white/10 p-4">
                <h3 className="font-semibold text-white">Communication History</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-teal-600 flex items-center justify-center text-xs text-white">PS</div>
                    <div className="bg-white/10 rounded-lg rounded-tl-none p-3 text-sm text-gray-200 max-w-[80%]">
                        <p>I noticed the projector is flickering and turning off randomly.</p>
                    </div>
                </div>

                <div className="flex gap-3 flex-row-reverse">
                    <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-xs text-white">Admin</div>
                    <div className="bg-blue-600/20 border border-blue-600/30 rounded-lg rounded-tr-none p-3 text-sm text-gray-200 max-w-[80%]">
                        <p>Thanks for reporting. We have assigned a technician to check this.</p>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10 p-4">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Type your message..."
                        className="flex-1 rounded-lg border border-white/10 bg-black/20 px-4 py-2 text-sm text-white focus:border-teal-500 focus:outline-none"
                    />
                    <button className="rounded-lg bg-teal-600 p-2 text-white hover:bg-teal-700">
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
