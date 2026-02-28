"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Plus, Search, ChevronRight, Briefcase, 
  Filter, MoreVertical, ShieldCheck,
  FileText, Zap, Rocket, Globe, Palette, Code,
  Clock, CheckCircle2, AlertCircle, Sparkles
} from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

const WORKSPACE_TAGS = {
  'Creative': 'bg-pink-500/20 text-pink-400 border-pink-500/20',
  'Coding': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20',
  'Business': 'bg-blue-500/20 text-blue-400 border-blue-500/20',
  'Strategy': 'bg-purple-500/20 text-purple-400 border-purple-500/20',
};

export default function WorkspacesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();

  const projectsQuery = useMemoFirebase(() => {
    if (!user || !db) return null;
    return query(
      collection(db, 'users', user.uid, 'legalCases'), // Repurposing same collection for backward compatibility
      orderBy('createdAt', 'desc')
    );
  }, [user, db]);

  const { data: projects, isLoading } = useCollection(projectsQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const filteredProjects = projects?.filter(p => 
    p.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  if (isUserLoading || !user) return null;

  return (
    <div className="flex flex-col h-full w-full bg-[#05060B] relative overflow-hidden font-cairo">
      {/* Animated Background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="px-6 py-6 flex items-center justify-between z-30 glass-panel border-none rounded-b-[2.5rem] shadow-2xl">
        <button className="w-11 h-11 rounded-2xl glass-panel flex items-center justify-center active:scale-90 transition-all border-none">
          <Filter className="w-5 h-5 text-gray-400" />
        </button>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5 text-blue-500" />
            <h2 className="text-xl font-black text-white uppercase tracking-tight">مساحات العمل</h2>
          </div>
          <span className="text-[8px] text-gray-500 font-black tracking-[0.4em] mt-1 uppercase">Ultra Multi-Project Engine</span>
        </div>
        <button className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center active:scale-90 transition-all shadow-lg shadow-blue-600/30">
          <Plus className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="px-6 pt-8 space-y-6 z-20">
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-panel p-5 rounded-[2.2rem] border-none bg-blue-500/5 shadow-xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] font-black text-gray-500 uppercase">المشاريع المفعلة</span>
            </div>
            <p className="text-3xl font-black text-white">{filteredProjects.length}</p>
          </div>
          <div className="glass-panel p-5 rounded-[2.2rem] border-none bg-emerald-500/5 shadow-xl">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] font-black text-gray-500 uppercase">حالة القبو</span>
            </div>
            <p className="text-xs font-black text-emerald-400 uppercase tracking-widest">تشفير عصبي نشط</p>
          </div>
        </div>

        <div className="relative group">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث في أرشيف مشاريعك الذكية..."
            className="w-full bg-white/[0.04] border border-white/10 h-16 pr-14 text-right text-xs text-white rounded-[2.2rem] focus:ring-2 focus:ring-blue-500/40 outline-none transition-all group-hover:border-white/20 shadow-inner"
          />
          <Search className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-hover:text-blue-500 transition-colors" />
        </div>
      </div>

      <ScrollArea className="flex-1 px-6 py-6 z-10">
        {isLoading ? (
           <div className="flex flex-col items-center justify-center py-20 gap-4">
             <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
             <span className="text-[10px] text-gray-600 font-black uppercase tracking-widest">تحميل البيانات...</span>
           </div>
        ) : filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[45vh] text-center space-y-6 opacity-50 animate-in fade-in zoom-in duration-700">
            <div className="w-20 h-20 bg-white/[0.02] rounded-full flex items-center justify-center border border-white/5">
              <Zap className="w-10 h-10 text-gray-700" />
            </div>
            <div className="space-y-2">
              <p className="text-white text-lg font-black">لا توجد مشاريع حالياً</p>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">ابدأ أول مساحة عمل بذكاء Ultra</p>
            </div>
            <button className="px-8 py-3 bg-blue-600/10 border border-blue-500/20 text-[10px] text-blue-400 font-black uppercase tracking-widest rounded-2xl active:scale-95 transition-all">
              إنشاء مساحة جديدة
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 pb-24">
            {filteredProjects.map((p) => (
              <div 
                key={p.id} 
                className="glass-panel p-6 rounded-[2.5rem] border-none animate-in fade-in slide-in-from-bottom-6 duration-500 active:scale-[0.98] transition-all hover:bg-white/[0.07] shadow-2xl group"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${WORKSPACE_TAGS[p.status as keyof typeof WORKSPACE_TAGS] || 'bg-white/5 text-white border-white/10'}`}>
                    {p.status || 'General'}
                  </div>
                  <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 hover:text-white transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>

                <div className="text-right space-y-3 mb-6">
                  <h4 className="text-[17px] font-black text-white leading-tight group-hover:text-blue-400 transition-colors">{p.title}</h4>
                  <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed font-bold">
                    {p.description || "لا يوجد وصف لهذه المساحة الذكية، قم بإضافة تفاصيل المشروع."}
                  </p>
                </div>
                
                <div className="flex items-center justify-between pt-5 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-600" />
                      <span className="text-[11px] text-gray-600 font-black">12</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500/60" />
                      <span className="text-[11px] text-emerald-500/60 font-black">Active</span>
                    </div>
                  </div>
                  <button className="text-[10px] font-black text-white bg-blue-600 px-6 py-3 rounded-2xl flex items-center gap-3 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">
                    دخول المشروع
                    <ChevronRight className="w-4 h-4 rotate-180" />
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
