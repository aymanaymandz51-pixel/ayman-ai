"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  FolderRoot, Plus, Search, ChevronRight, Briefcase, 
  Clock, Scale, Gavel, Filter, MoreVertical, ShieldCheck,
  FileText, UserCheck, AlertCircle
} from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

const CASE_STATUS_COLORS = {
  'Open': 'bg-emerald-500/20 text-emerald-400',
  'Closed': 'bg-gray-500/20 text-gray-400',
  'Pending': 'bg-yellow-500/20 text-yellow-400',
  'Archived': 'bg-blue-500/20 text-blue-400',
};

export default function CasesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();

  const casesQuery = useMemoFirebase(() => {
    if (!user || !db) return null;
    return query(
      collection(db, 'users', user.uid, 'legalCases'),
      orderBy('createdAt', 'desc')
    );
  }, [user, db]);

  const { data: cases, isLoading } = useCollection(casesQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const filteredCases = cases?.filter(c => 
    c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.caseNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.clientName?.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  if (isUserLoading || !user) return null;

  return (
    <div className="flex flex-col h-full w-full bg-[#05060B] relative overflow-hidden font-cairo">
      {/* Header */}
      <div className="px-5 py-6 flex items-center justify-between z-30 glass-panel border-none rounded-b-[2rem]">
        <button className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all">
          <Filter className="w-5 h-5 text-gray-400" />
        </button>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-tight">خزنة القضايا</h2>
          </div>
          <span className="text-[8px] text-gray-500 font-black tracking-[0.3em] mt-0.5">SECURE CASE MANAGEMENT</span>
        </div>
        <button className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center active:scale-90 transition-all shadow-lg shadow-blue-500/20">
          <Plus className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Stats & Search */}
      <div className="px-5 pt-6 space-y-5 z-20">
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-panel p-4 rounded-[1.8rem] border-none bg-blue-500/5">
            <span className="text-[9px] font-black text-gray-500 uppercase block mb-1">Active Cases</span>
            <p className="text-2xl font-black text-white">{filteredCases.length}</p>
          </div>
          <div className="glass-panel p-4 rounded-[1.8rem] border-none bg-emerald-500/5">
            <span className="text-[9px] font-black text-gray-500 uppercase block mb-1">Protection</span>
            <p className="text-xs font-black text-emerald-400">AES-256 ACTIVE</p>
          </div>
        </div>

        <div className="relative">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث برقم القضية أو اسم الموكل..."
            className="w-full bg-white/[0.04] border border-white/10 h-14 pr-12 text-right text-xs text-white rounded-[1.8rem] focus:ring-2 focus:ring-blue-500/40 outline-none transition-all"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
        </div>
      </div>

      {/* Case List */}
      <ScrollArea className="flex-1 px-5 py-6 z-10">
        {isLoading ? (
           <div className="flex justify-center py-10">
             <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
           </div>
        ) : filteredCases.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh] text-center space-y-4 opacity-40">
            <Gavel className="w-10 h-10 text-gray-600" />
            <p className="text-white text-sm font-black">لا توجد قضايا مسجلة حالياً</p>
            <button className="text-[10px] text-blue-400 underline font-black uppercase">إضافة أول قضية</button>
          </div>
        ) : (
          <div className="space-y-4 pb-12">
            {filteredCases.map((c) => (
              <div 
                key={c.id} 
                className="glass-panel p-5 rounded-[2rem] border-none animate-in fade-in duration-500 active:scale-[0.98] transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${CASE_STATUS_COLORS[c.status as keyof typeof CASE_STATUS_COLORS] || 'bg-white/5 text-white'}`}>
                    {c.status}
                  </div>
                  <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right space-y-1 mb-4">
                  <h4 className="text-sm font-black text-white leading-relaxed">{c.title}</h4>
                  <div className="flex items-center justify-end gap-2 text-[9px] text-gray-500 font-bold">
                    <span>{c.caseNumber}</span>
                    <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                    <span>{c.clientName}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <FileText className="w-3 h-3 text-gray-600" />
                      <span className="text-[9px] text-gray-600 font-bold">12</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <AlertCircle className="w-3 h-3 text-red-500/50" />
                      <span className="text-[9px] text-red-500/50 font-bold">2</span>
                    </div>
                  </div>
                  <button className="text-[9px] font-black text-blue-400 bg-blue-500/10 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-500/20 transition-all">
                    عرض التفاصيل
                    <ChevronRight className="w-3 h-3 rotate-180" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
