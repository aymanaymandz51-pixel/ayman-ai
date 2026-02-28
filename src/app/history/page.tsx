
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, MessageSquare, Calendar, Trash2, ArrowRight, Clock, Search } from 'lucide-react';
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
  const [chats, setChats] = useState<SavedChat[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('aymen_saved_chats') || '[]');
    setChats(saved);
  }, []);

  const deleteChat = (id: number) => {
    const updated = chats.filter(c => c.id !== id);
    setChats(updated);
    localStorage.setItem('aymen_saved_chats', JSON.stringify(updated));
    toast({
      title: "تم الحذف",
      description: "تمت إزالة المحادثة من السجل بنجاح.",
    });
  };

  const filteredChats = chats.filter(chat => 
    chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full w-full bg-[#0A0B14] relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full"></div>

      {/* Header */}
      <div className="p-8 flex items-center justify-between z-20 glass-panel border-none border-b border-white/5">
        <div className="w-10"></div>
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold tracking-tight text-white">سجل المحادثات</h2>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">تاريخ ذكاءك الاصطناعي</span>
        </div>
        <Link href="/chat">
          <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center hover:bg-white/10 transition-colors border-none">
            <ChevronLeft className="w-6 h-6 text-white" />
          </div>
        </Link>
      </div>

      {/* Search Bar */}
      <div className="p-6 pb-2 z-10">
        <div className="relative group">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="البحث في المحادثات..."
            className="w-full bg-white/5 border border-white/10 h-12 rounded-2xl pr-12 text-right text-sm text-white focus:ring-1 focus:ring-blue-500 transition-all outline-none"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
        </div>
      </div>

      {/* History List */}
      <ScrollArea className="flex-1 p-6">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh] text-center space-y-4 opacity-50">
            <Clock className="w-12 h-12 text-gray-600" />
            <div className="space-y-1">
              <p className="text-white font-medium">لا توجد محادثات محفوظة</p>
              <p className="text-xs text-gray-500">ابدأ محادثة جديدة وقم بحفظها لتظهر هنا.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 pb-10">
            {filteredChats.map((chat) => (
              <div 
                key={chat.id} 
                className="group relative glass-panel p-5 rounded-[2rem] border-none hover:bg-white/10 transition-all active:scale-[0.98] animate-in slide-in-from-bottom-4 duration-500"
              >
                <div className="flex items-start justify-between">
                  <button 
                    onClick={() => deleteChat(chat.id)}
                    className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="text-right flex-1 ml-4">
                    <div className="flex items-center justify-end gap-2 mb-1">
                      <span className="text-[10px] text-gray-500 font-medium">{chat.date}</span>
                      <Calendar className="w-3 h-3 text-blue-400" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1 line-clamp-1">{chat.preview}</h4>
                    <div className="flex items-center justify-end gap-2">
                       <span className="text-[10px] text-blue-400/70 font-bold uppercase tracking-tighter">معالجة مكتملة</span>
                       <MessageSquare className="w-3 h-3 text-gray-500" />
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <Link href="/chat" className="text-[10px] font-bold text-white bg-blue-600 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-500 transition-colors">
                    استعادة المحادثة
                    <ArrowRight className="w-3 h-3 rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Footer Info */}
      <div className="p-6 text-center">
        <p className="text-[9px] text-gray-600 uppercase tracking-widest">تشفير كامل للمحادثات المحفوظة</p>
      </div>
    </div>
  );
}
