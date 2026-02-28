"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronRight, 
  ChevronLeft, 
  User, 
  Moon, 
  ShieldCheck, 
  Fingerprint, 
  Info, 
  Bell, 
  Smartphone,
  Check,
  LogOut,
  Zap,
  Lock,
  Cpu
} from 'lucide-react';
import { Switch } from "@/components/ui/switch";
import { useAuth, useUser, useFirestore, useDoc, updateDocumentNonBlocking, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

const THEMES = [
  { id: 'dark', name: 'Dark', color: 'bg-zinc-900' },
  { id: 'purple', name: 'Purple', color: 'bg-indigo-600' },
  { id: 'blue', name: 'Blue', color: 'bg-blue-600' },
];

export default function SettingsPage() {
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();

  const settingsRef = useMemoFirebase(() => {
    if (!user || !db) return null;
    return doc(db, 'users', user.uid, 'userSettings', 'main');
  }, [user, db]);

  const { data: settings } = useDoc(settingsRef);
  const [selectedTheme, setSelectedTheme] = useState('dark');

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
    if (settings?.theme) {
      setSelectedTheme(settings.theme);
    }
  }, [user, isUserLoading, router, settings]);

  const handleThemeChange = (themeId: string) => {
    setSelectedTheme(themeId);
    if (settingsRef) {
      updateDocumentNonBlocking(settingsRef, {
        theme: themeId,
        updatedAt: new Date().toISOString()
      });
    }
  };

  const handleLogout = () => {
    auth.signOut().then(() => router.push('/'));
  };

  if (isUserLoading || !user) return null;

  return (
    <div className="flex flex-col h-full w-full bg-[#05060B] relative overflow-hidden font-cairo">
      <div className="p-8 flex items-center justify-between z-20 glass-panel border-none rounded-b-[2rem] shadow-xl">
        <div className="w-10"></div>
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-black tracking-tight text-white uppercase">الإعدادات الذكية</h2>
          <span className="text-[7px] text-gray-500 font-black tracking-[0.4em] mt-1">AI HUB CONFIGURATION</span>
        </div>
        <Link href="/chat" className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center hover:bg-white/10 transition-colors">
          <ChevronLeft className="w-6 h-6 text-white" />
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-12 z-10">
        <div className="glass-panel p-6 rounded-[2.5rem] flex items-center justify-between group bg-blue-500/5 border-blue-500/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shadow-lg">
              <User className="w-7 h-7 text-blue-500" />
            </div>
            <div className="text-right">
              <h3 className="font-black text-lg text-white">{user.displayName || 'مستخدم Ultra'}</h3>
              <p className="text-[10px] text-muted-foreground font-bold">{user.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 hover:bg-red-500/20 transition-all">
            <LogOut className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mr-2 text-right">الأمان العصبي</h4>
          <div className="glass-panel p-6 rounded-[2.2rem] flex flex-col gap-5 border-emerald-500/10">
             <div className="flex items-center justify-between">
                <div className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-black tracking-widest">ACTIVE</div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-black text-white">تشفير AES-256</span>
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                </div>
             </div>
             <div className="h-[1px] w-full bg-white/5"></div>
             <div className="flex items-center justify-between">
                <Switch checked={true} />
                <div className="flex items-center gap-3">
                  <span className="text-sm font-black text-white">البصمة الحيوية</span>
                  <Fingerprint className="w-5 h-5 text-blue-500" />
                </div>
             </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mr-2 text-right">المظهر المستقبلي</h4>
          <div className="glass-panel p-6 rounded-[2.2rem] flex justify-between items-center">
             <div className="flex gap-4">
               {THEMES.map((theme) => (
                 <button 
                  key={theme.id}
                  onClick={() => handleThemeChange(theme.id)}
                  className={`w-11 h-11 rounded-2xl relative transition-all duration-300 ${theme.color} ${
                    selectedTheme === theme.id ? 'ring-2 ring-blue-500 ring-offset-4 ring-offset-black scale-110 shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'opacity-40 hover:opacity-100'
                  }`}
                 >
                   {selectedTheme === theme.id && <Check className="w-5 h-5 text-white absolute inset-0 m-auto" />}
                 </button>
               ))}
             </div>
             <span className="text-sm font-black text-white">سمة النظام</span>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mr-2 text-right">النواة العصبية</h4>
          <div className="glass-panel p-5 rounded-[2.2rem] flex items-center justify-between hover:bg-white/5 transition-all cursor-pointer group">
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-blue-500 transition-all" />
            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-sm font-black text-white block">Aymen Ultra v3.0</span>
                <span className="text-[8px] text-gray-600 font-black uppercase">Latest Engine Installed</span>
              </div>
              <Cpu className="w-6 h-6 text-zinc-500 group-hover:text-blue-500 transition-all" />
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 text-center pb-10 opacity-30">
        <p className="text-[7px] text-gray-500 uppercase font-black tracking-[0.5em]">Powered by Neural AI Infrastructure</p>
      </div>
    </div>
  );
}
