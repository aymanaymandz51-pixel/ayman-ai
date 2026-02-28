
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
  LogOut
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
      {/* Header */}
      <div className="p-8 flex items-center justify-between border-b border-white/5 z-20 glass-panel border-none rounded-b-[2rem]">
        <div className="w-10"></div>
        <h2 className="text-xl font-bold tracking-tight text-white">إعدادات المحامي</h2>
        <Link href="/chat" className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center hover:bg-white/10 transition-colors">
          <ChevronLeft className="w-6 h-6 text-white" />
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-10 z-10">
        {/* Profile Card */}
        <div className="glass-panel p-6 rounded-3xl flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
              <User className="w-6 h-6 text-blue-500" />
            </div>
            <div className="text-right">
              <h3 className="font-bold text-lg text-white">{user.displayName || 'حضرة المحامي'}</h3>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        {/* Section: Security Status */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mr-2 text-right">حالة الحماية</h4>
          <div className="glass-panel p-6 rounded-3xl flex flex-col gap-4">
             <div className="flex items-center justify-between">
                <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black">نشط</div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-white">تشفير AES-256</span>
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                </div>
             </div>
             <p className="text-[10px] text-gray-500 text-right leading-relaxed">
               كافة محادثاتك وملفاتك مشفرة ومخزنة في خوادم سحابية محمية. لا يمكن لأي طرف ثالث، حتى "أيمن AI"، الوصول لمحتواك.
             </p>
          </div>
        </div>

        {/* Section: Appearance */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mr-2 text-right">المظهر القانوني</h4>
          <div className="glass-panel p-6 rounded-3xl flex justify-between items-center">
             <div className="flex gap-4">
               {THEMES.map((theme) => (
                 <button 
                  key={theme.id}
                  onClick={() => handleThemeChange(theme.id)}
                  className={`w-10 h-10 rounded-xl relative transition-all duration-300 ${theme.color} ${
                    selectedTheme === theme.id ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-110' : 'opacity-40 hover:opacity-100'
                  }`}
                 >
                   {selectedTheme === theme.id && <Check className="w-4 h-4 text-white absolute inset-0 m-auto" />}
                 </button>
               ))}
             </div>
             <span className="text-sm font-medium text-white">سمة التطبيق</span>
          </div>
        </div>

        {/* Section: General Info */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mr-2 text-right">عن المنصة</h4>
          <div className="glass-panel p-4 rounded-3xl flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-blue-500" />
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-white">الإصدار القانوني 3.0.1</span>
              <Info className="w-5 h-5 text-zinc-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
