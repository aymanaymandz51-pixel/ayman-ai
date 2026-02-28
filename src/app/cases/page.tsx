"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Plus, Search, ChevronRight, Briefcase, 
  Filter, MoreVertical, ShieldCheck,
  FileText, Zap, Rocket, Globe, Palette, Code
} from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

const WORKSPACE_TAGS = {
  'Creative': 'bg-pink-500/20 text-pink-400',
  'Coding': 'bg-emerald-500/20 text-emerald-400',
  'Business': 'bg-blue-500/20 text-blue-400',
  'Strategy': 'bg-purple-500/20 text-purple-400',
};

export default function WorkspacesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();

  // We'll repurpose the "legalCases" collection for "Projects/Workspaces" for now
  const projectsQuery = useMemoFirebase(() => {
    if (!user || !db) return null;
    return query(
      collection(db, 'users', user.uid, 'legalCases'),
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
      <div className="px-5 py-6 flex items-center justify-between z-30 glass-panel border-none rounded-b-[2rem]">
        <button className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all">
          <Filter className="w-5 h-5 text-gray-400" />
        </button>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <Rocket className="w-4 h-4 text-blue-400" />
            <h2 className="text-lg font-black text-white uppercase tracking-tight">مساحات العمل</h2>
          </div>
          <span className="text-[8px] text-gray-500 font-black tracking-[0.3em] mt-0.5 uppercase">AI Workspace Hub</span>
        </div>
        <button className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center active:scale-90 transition-all shadow-lg shadow-blue-500/20">
          <Plus className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="px-5 pt-6 space-y-5 z-20">
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-panel p-4 rounded-[1.8rem] border-none bg-blue-500/5">
            <span className="text-[9px] font-black text-gray-500 uppercase block mb-1">Active Projects</span>
            <p className="text-2xl font-black text-white">{filteredProjects.length}</p>
          </div>
          <div className="glass-panel p-4 rounded-[1.8rem] border-none bg-emerald-500/5">
            <span className="text-[9px] font-black text-gray-500 uppercase block mb-1">Vault Status</span>
            <p className="text-xs font-black text-emerald-400 uppercase">Neural Protected</p>
          </div>
        </div>

        <div className="relative group">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث في مشاريعك الذكية..."
            className="w-full bg-white/[0.04] border border-white/10 h-14 pr-12 text-right text-xs text-white rounded-[1.8rem] focus:ring-2 focus:ring-blue-500/40 outline-none transition-all group-hover:border-white/20"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-hover:text-blue-500 transition-colors" />
        </div>
      </div>

      <ScrollArea className="flex-1 px-5 py-6 z-10">
        {isLoading ? (
           <div className="flex justify-center py-10">
             <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
           </div>
        ) : filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh] text-center space-y-4 opacity-40">
            <Zap className="w-10 h-10 text-gray-600" />
            <p className="text-white text-sm font-black">لا توجد مشاريع مفعلة حالياً</p>
            <button className="text-[10px] text-blue-400 underline font-black uppercase tracking-widest">إنشاء أول مساحة عمل</button>
          </div>
        ) : (
          <div className="space-y-4 pb-12">
            {filteredProjects.map((p) => (
              <div 
                key={p.id} 
                className="glass-panel p-5 rounded-[2.2rem] border-none animate-in fade-in duration-500 active:scale-[0.98] transition-all hover:bg-white/[0.05]"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${WORKSPACE_TAGS[p.status as keyof typeof WORKSPACE_TAGS] || 'bg-white/5 text-white'}`}>
                    {p.status || 'General'}
                  </div>
                  <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right space-y-2 mb-5">
                  <h4 className="text-sm font-black text-white leading-relaxed">{p.title}</h4>
                  <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed font-bold">
                    {p.description || "لا يوجد وصف لهذه المساحة الذكية."}
                  </p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-gray-600" />
                      <span className="text-[10px] text-gray-600 font-bold">8</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-blue-500/50" />
                      <span className="text-[10px] text-blue-500/50 font-bold">AI Active</span>
                    </div>
                  </div>
                  <button className="text-[9px] font-black text-blue-400 bg-blue-500/10 px-5 py-2.5 rounded-xl flex items-center gap-2 hover:bg-blue-500/20 transition-all">
                    دخول المساحة
                    <ChevronRight className="w-3.5 h-3.5 rotate-180" />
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
