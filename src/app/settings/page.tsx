
"use client";

import React, { useState } from 'react';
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
  Check
} from 'lucide-react';
import { Switch } from "@/components/ui/switch";

const THEMES = [
  { id: 'dark', name: 'Dark', color: 'bg-zinc-900' },
  { id: 'purple', name: 'Purple', color: 'bg-neon-purple' },
  { id: 'blue', name: 'Blue', color: 'bg-neon-blue' },
];

export default function SettingsPage() {
  const [selectedTheme, setSelectedTheme] = useState('dark');

  return (
    <div className="flex flex-col h-full w-full bg-neon-dark relative">
      {/* Header */}
      <div className="p-8 flex items-center justify-between border-b border-white/5">
        <div className="w-10"></div>
        <h2 className="text-xl font-bold tracking-tight">الإعدادات</h2>
        <Link href="/chat" className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center hover:bg-white/10 transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-10">
        {/* Profile Card */}
        <div className="glass-panel p-6 rounded-3xl flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-neon-blue/20 border border-neon-blue/30 flex items-center justify-center">
              <User className="w-6 h-6 text-neon-blue" />
            </div>
            <div className="text-right">
              <h3 className="font-bold text-lg">أحمد العمري</h3>
              <p className="text-xs text-muted-foreground">ahmed.omari@example.com</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>

        {/* Section: Chat & Notifications */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mr-2 text-right">إعدادات الدردشة</h4>
          <div className="glass-panel rounded-3xl overflow-hidden divide-y divide-white/5">
            <div className="p-4 flex items-center justify-between">
              <Switch defaultChecked />
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">حفظ السجل</span>
                <Moon className="w-4 h-4 text-neon-purple" />
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <Switch defaultChecked />
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">إشعارات ذكية</span>
                <Bell className="w-4 h-4 text-neon-blue" />
              </div>
            </div>
          </div>
        </div>

        {/* Section: Themes */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mr-2 text-right">المظهر</h4>
          <div className="glass-panel p-6 rounded-3xl flex justify-between items-center">
             <div className="flex gap-4">
               {THEMES.map((theme) => (
                 <button 
                  key={theme.id}
                  onClick={() => setSelectedTheme(theme.id)}
                  className={`w-10 h-10 rounded-xl relative transition-all duration-300 ${theme.color} ${
                    selectedTheme === theme.id ? 'ring-2 ring-white ring-offset-2 ring-offset-neon-dark scale-110' : 'opacity-40 hover:opacity-100'
                  }`}
                 >
                   {selectedTheme === theme.id && <Check className="w-4 h-4 text-white absolute inset-0 m-auto" />}
                 </button>
               ))}
             </div>
             <span className="text-sm font-medium">سمة التطبيق</span>
          </div>
        </div>

        {/* Section: Security */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mr-2 text-right">الأمان</h4>
          <div className="glass-panel rounded-3xl overflow-hidden divide-y divide-white/5">
            <div className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-neon-blue transition-colors" />
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">بصمة الأصبع</span>
                <Fingerprint className="w-5 h-5 text-neon-blue" />
              </div>
            </div>
            <div className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
               <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-neon-blue transition-colors" />
               <div className="flex items-center gap-3">
                <span className="text-sm font-medium">كلمة المرور</span>
                <ShieldCheck className="w-5 h-5 text-neon-purple" />
              </div>
            </div>
          </div>
        </div>

        {/* Section: About */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mr-2 text-right">عن التطبيق</h4>
          <div className="glass-panel p-4 rounded-3xl flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-neon-blue" />
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">الإصدار 1.0.4</span>
              <Info className="w-5 h-5 text-zinc-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
