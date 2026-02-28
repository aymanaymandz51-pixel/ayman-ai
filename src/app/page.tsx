
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AymenBrain } from '@/components/AymenBrain';
import { Chrome, Apple, ArrowRight, Lock, Mail } from 'lucide-react';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate navigation
    setTimeout(() => {
      window.location.href = '/chat';
    }, 800);
  };

  return (
    <div className="flex flex-col h-full w-full p-8 justify-between relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-neon-blue/10 blur-[100px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-64 h-64 bg-neon-purple/10 blur-[100px] rounded-full animate-pulse delay-700"></div>

      <div className="mt-16 text-center z-10">
        <div className="inline-block relative">
          <AymenBrain className="mb-6 scale-110" />
          <div className="absolute inset-0 bg-neon-blue/20 blur-3xl rounded-full -z-10 animate-glow-pulse"></div>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-glow-blue bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
          أيمن AI
        </h1>
        <p className="text-muted-foreground text-xs mt-2 tracking-[0.2em] uppercase">مستقبلك يبدأ هنا</p>
      </div>

      <div className="space-y-6 z-10">
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <div className="relative group">
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-neon-blue transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <Input 
                type="email" 
                required
                placeholder="البريد الإلكتروني" 
                className="glass-panel border-white/5 bg-white/5 h-14 pr-12 rounded-2xl focus:ring-neon-blue focus:border-neon-blue/50 text-right transition-all"
              />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <div className="relative group">
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-neon-blue transition-colors">
                <Lock className="w-4 h-4" />
              </div>
              <Input 
                type="password" 
                required
                placeholder="كلمة المرور" 
                className="glass-panel border-white/5 bg-white/5 h-14 pr-12 rounded-2xl focus:ring-neon-blue focus:border-neon-blue/50 text-right transition-all"
              />
            </div>
            <div className="flex justify-end px-2">
              <button type="button" className="text-[11px] text-muted-foreground hover:text-neon-blue transition-colors">نسيت كلمة المرور؟</button>
            </div>
          </div>

          <Button 
            disabled={isLoading}
            className="w-full h-14 bg-neon-blue hover:bg-neon-blue/80 text-white rounded-2xl neon-blue-glow border-none transition-all duration-300 font-bold text-lg group"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>جاري الدخول...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span>دخول</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            )}
          </Button>
        </form>

        <div className="flex items-center gap-4 py-2">
          <div className="h-[1px] flex-1 bg-white/5"></div>
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">أو المتابعة عبر</span>
          <div className="h-[1px] flex-1 bg-white/5"></div>
        </div>

        <div className="flex gap-4">
          <Button variant="outline" className="flex-1 glass-panel border-white/10 h-14 rounded-2xl hover:bg-white/10 active:scale-95 transition-all">
            <Chrome className="w-5 h-5 text-red-400" />
          </Button>
          <Button variant="outline" className="flex-1 glass-panel border-white/10 h-14 rounded-2xl hover:bg-white/10 active:scale-95 transition-all">
            <Apple className="w-5 h-5" />
          </Button>
        </div>

        <div className="text-center pt-2">
          <p className="text-xs text-muted-foreground">ليس لديك حساب؟ <button className="font-bold text-white hover:text-neon-blue transition-colors underline-offset-4 hover:underline">سجل الآن</button></p>
        </div>
      </div>

      <div className="pb-4 text-center">
        <p className="text-[9px] text-muted-foreground/40 font-medium tracking-tighter uppercase">Developed by Future Intelligence Systems • v1.1.0</p>
      </div>
    </div>
  );
}
