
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
    toast({
      title: "تحديث السجل",
      description: "تم مسح البيانات بنجاح من الذاكرة العصبية.",
    });
  };

  if (!mounted || !chats) return null;

  const filteredChats = chats.filter(chat => 
    chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full w-full bg-[#05060B] relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full"></div>

      {/* Header */}
      <div className="px-8 py-8 flex items-center justify-between z-30 glass-panel border-none border-b border-white/5 rounded-b-[2.5rem]">
        <div className="w-10"></div>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <HistoryIcon className="w-4 h-4 text-blue-400" />
            <h2 className="text-xl font-black tracking-tight text-white uppercase">Neural Logs</h2>
          </div>
          <span className="text-[9px] text-gray-500 font-black tracking-[0.3em] mt-1">SECURE ARCHIVE</span>
        </div>
        <Link href="/chat">
          <div className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center hover:bg-white/10 transition-all border-none">
            <ChevronLeft className="w-6 h-6 text-white" />
          </div>
        </Link>
      </div>

      {/* Dashboard Section */}
      <div className="px-6 pt-6 z-20">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="glass-panel p-4 rounded-3xl border-none bg-blue-500/5">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-3 h-3 text-yellow-400" />
              <span className="text-[10px] font-black text-gray-400 uppercase">Total Chats</span>
            </div>
            <p className="text-2xl font-black text-white">{chats.length}</p>
          </div>
          <div className="glass-panel p-4 rounded-3xl border-none bg-emerald-500/5">
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 className="w-3 h-3 text-emerald-400" />
              <span className="text-[10px] font-black text-gray-400 uppercase">Nodes Active</span>
            </div>
            <p className="text-2xl font-black text-white">402</p>
          </div>
        </div>

        <div className="relative group">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث في أرشيف الأفكار..."
            className="w-full bg-white/[0.03] border border-white/10 h-14 pr-14 text-right text-sm text-white rounded-[2rem] focus:ring-2 focus:ring-blue-500/50 transition-all outline-none"
          />
          <Search className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-blue-400 transition-colors" />
        </div>
      </div>

      {/* Logs List */}
      <ScrollArea className="flex-1 px-6 py-6 z-10">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh] text-center space-y-6 opacity-40 animate-in fade-in zoom-in duration-700">
            <div className="p-6 rounded-full bg-white/5 border border-white/10">
              <Cpu className="w-12 h-12 text-gray-600" />
            </div>
            <div className="space-y-2">
              <p className="text-white text-lg font-black tracking-tighter">السجل فارغ تماماً</p>
              <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest px-10 leading-relaxed">لم يتم العثور على أي جلسات معالجة مخزنة في هذا النطاق.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 pb-20">
            {filteredChats.map((chat) => (
              <div 
                key={chat.id} 
                className="group relative glass-panel p-6 rounded-[2.5rem] border-none hover:bg-white/[0.07] transition-all active:scale-[0.98] animate-in slide-in-from-bottom-6 duration-700"
              >
                <div className="flex items-start justify-between">
                  <button 
                    onClick={() => deleteChat(chat.id)}
                    className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/20"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>

                  <div className="text-right flex-1 ml-4">
                    <div className="flex items-center justify-end gap-2 mb-2">
                      <span className="text-[9px] text-gray-500 font-black tracking-wider">{chat.date}</span>
                      <Calendar className="w-3 h-3 text-blue-500" />
                    </div>
                    <h4 className="text-sm font-black text-white mb-2 line-clamp-2 leading-relaxed">{chat.preview}</h4>
                    <div className="flex items-center justify-end gap-3">
                       <span className="text-[9px] text-blue-400 font-black uppercase bg-blue-500/10 px-2 py-0.5 rounded-md">Optimized</span>
                       <div className="flex items-center gap-1">
                          <span className="text-[9px] text-gray-500 font-bold">{chat.messages.length}</span>
                          <MessageSquare className="w-3 h-3 text-gray-600" />
                       </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-5 flex justify-end">
                  <Link href="/chat" className="text-[10px] font-black text-white bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-3 rounded-2xl flex items-center gap-3 hover:shadow-[0_5px_15px_rgba(37,99,235,0.4)] transition-all">
                    استعادة الجلسة
                    <ArrowRight className="w-4 h-4 rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Footer Info */}
      <div className="p-6 text-center z-20">
        <div className="h-[1px] w-12 bg-white/10 mx-auto mb-4"></div>
        <p className="text-[8px] text-gray-700 uppercase font-black tracking-[0.4em]">Encrypted Storage Protocol v2.1</p>
      </div>
    </div>
  );
}
