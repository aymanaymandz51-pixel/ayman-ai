
"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AymenBrain } from '@/components/AymenBrain';
import { Chrome, Apple } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex flex-col h-full w-full p-8 justify-between">
      <div className="mt-12 text-center">
        <AymenBrain className="mb-8" />
        <h1 className="text-3xl font-bold tracking-tight text-glow-blue">Aymen AI</h1>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground ml-2 text-right block w-full">البريد الإلكتروني</label>
          <Input 
            type="email" 
            placeholder="example@mail.com" 
            className="glass-panel border-white/5 bg-white/5 h-12 rounded-2xl focus:ring-neon-blue"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground ml-2 text-right block w-full">كلمة المرور</label>
          <Input 
            type="password" 
            placeholder="••••••••" 
            className="glass-panel border-white/5 bg-white/5 h-12 rounded-2xl focus:ring-neon-blue"
          />
        </div>

        <Button asChild className="w-full h-12 bg-neon-blue hover:bg-neon-blue/80 text-white rounded-2xl neon-blue-glow border-none transition-all duration-300">
          <Link href="/chat">تسجيل الدخول</Link>
        </Button>

        <div className="flex flex-col items-center gap-2 pt-2">
          <button className="text-xs text-muted-foreground hover:text-neon-blue transition-colors">نسيت كلمة المرور؟</button>
          <button className="text-xs font-semibold text-white hover:underline">إنشاء حساب جديد</button>
        </div>

        <div className="flex items-center gap-4 py-4">
          <div className="h-[1px] flex-1 bg-white/10"></div>
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest">أو عبر</span>
          <div className="h-[1px] flex-1 bg-white/10"></div>
        </div>

        <div className="flex gap-4">
          <Button variant="outline" className="flex-1 glass-panel border-white/10 h-12 rounded-2xl hover:bg-white/10">
            <Chrome className="w-4 h-4 mr-2" />
            <span className="text-sm">Google</span>
          </Button>
          <Button variant="outline" className="flex-1 glass-panel border-white/10 h-12 rounded-2xl hover:bg-white/10">
            <Apple className="w-4 h-4 mr-2" />
            <span className="text-sm">Apple</span>
          </Button>
        </div>
      </div>

      <div className="pb-4 text-center">
        <p className="text-[10px] text-muted-foreground/50">Designed for Future • v1.0.4</p>
      </div>
    </div>
  );
}
