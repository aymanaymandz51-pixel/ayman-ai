
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, MessageSquare, Calendar, Trash2, ArrowRight, Clock, Search, BarChart3, Zap, Cpu, History as HistoryIcon } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { toast } from '@/hooks/use-toast';

interface SavedChat {
  id: number;
  date: string;
  preview: string;
  messages: any[];
}

export default function HistoryPage() {
  const [chats, setChats] = useState<SavedChat[]>();
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = JSON.parse(localStorage.getItem('aymen_saved_chats') || '[]');
    setChats(saved);
  }, []);

  const deleteChat = (id: number) => {
    if (!chats) return;
    const updated = chats.filter(c => c.id !== id);
    setChats(updated);
    localStorage.setItem('aymen_saved_chats', JSON.stringify(updated));
    toast({ title: "تحديث السجل", description: "تم مسح البيانات بنجاح." });
  };

  if (!mounted || !chats) return null;

  const filteredChats = chats.filter(chat => 
    chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full w-full bg-[#05060B] relative overflow-hidden font-cairo">
      {/* Header */}
      <div className="px-5 py-6 flex items-center justify-between z-30 glass-panel border-none border-b border-white/5 rounded-b-[2rem]">
        <div className="w-10"></div>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <HistoryIcon className="w-4 h-4 text-blue-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-tight">Neural Logs</h2>
          </div>
          <span className="text-[8px] text-gray-500 font-black tracking-[0.3em] mt-0.5">SECURE ARCHIVE</span>
        </div>
        <Link href="/chat">
          <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all border-none">
            <ChevronLeft className="w-6 h-6 text-white" />
          </div>
        </Link>
      </div>

      {/* Search & Stats */}
      <div className="px-5 pt-6 z-20 space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-panel p-4 rounded-[1.8rem] border-none bg-blue-500/5">
            <span className="text-[9px] font-black text-gray-500 uppercase block mb-1">Total Chats</span>
            <p className="text-2xl font-black text-white">{chats.length}</p>
          </div>
          <div className="glass-panel p-4 rounded-[1.8rem] border-none bg-emerald-500/5">
            <span className="text-[9px] font-black text-gray-500 uppercase block mb-1">Active Nodes</span>
            <p className="text-2xl font-black text-white">402</p>
          </div>
        </div>

        <div className="relative">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث في الأرشيف..."
            className="w-full bg-white/[0.04] border border-white/10 h-14 pr-12 text-right text-xs text-white rounded-[1.8rem] focus:ring-2 focus:ring-blue-500/40 outline-none transition-all"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
        </div>
      </div>

      {/* Logs List */}
      <ScrollArea className="flex-1 px-5 py-6 z-10">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh] text-center space-y-4 opacity-40 animate-in fade-in">
            <Cpu className="w-10 h-10 text-gray-600" />
            <p className="text-white text-sm font-black">لا يوجد سجلات حالياً</p>
          </div>
        ) : (
          <div className="space-y-4 pb-12">
            {filteredChats.map((chat) => (
              <div 
                key={chat.id} 
                className="glass-panel p-5 rounded-[2rem] border-none animate-in slide-in-from-bottom-4 duration-500 active:scale-[0.98] transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <button 
                    onClick={() => deleteChat(chat.id)}
                    className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 active:scale-90"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="text-right flex-1 ml-4">
                    <div className="flex items-center justify-end gap-1.5 mb-1.5">
                      <span className="text-[8px] text-gray-500 font-black">{chat.date}</span>
                      <Calendar className="w-3 h-3 text-blue-500" />
                    </div>
                    <h4 className="text-xs font-black text-white line-clamp-2 leading-relaxed">{chat.preview}</h4>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-3 h-3 text-gray-600" />
                    <span className="text-[9px] text-gray-500 font-bold">{chat.messages.length} رسالة</span>
                  </div>
                  <Link href="/chat" className="text-[9px] font-black text-white bg-blue-600 px-5 py-2.5 rounded-xl flex items-center gap-2 active:scale-95 transition-all">
                    استعادة
                    <ArrowRight className="w-3 h-3 rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      <div className="p-4 text-center pb-8 opacity-40">
        <p className="text-[7px] text-gray-500 uppercase font-black tracking-[0.4em]">Encrypted Storage Protocol v2.1</p>
      </div>
    </div>
  );
}
