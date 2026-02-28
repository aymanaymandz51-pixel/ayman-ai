
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AymenBrain } from '@/components/AymenBrain';
import { Chrome, Apple, ArrowRight, Lock, Mail, EyeOff, Eye, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      router.push('/chat');
    }, 1500);
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-col h-full w-full p-8 justify-between relative overflow-hidden bg-[#05060B]">
      {/* Cinematic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(circle_at_30%_20%,_rgba(59,130,246,0.1)_0%,_transparent_50%)] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[100%] h-[100%] bg-[radial-gradient(circle_at_70%_80%,_rgba(139,92,246,0.08)_0%,_transparent_50%)] pointer-events-none"></div>
      
      {/* Decorative Lines */}
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent -translate-x-1/2 opacity-20"></div>

      {/* Header Section */}
      <div className="text-center z-10 pt-10 animate-in fade-in slide-in-from-top-8 duration-1000">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-400 font-bold uppercase tracking-widest mb-6">
          <Sparkles className="w-3 h-3" />
          مستقبل الذكاء هنا
        </div>
        <h1 className="text-5xl font-black tracking-tighter text-white mb-2">
          أيمن <span className="text-glow-blue bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">AI</span>
        </h1>
        <p className="text-gray-500 text-xs font-medium tracking-[0.2em] uppercase">The Ultimate Neural Assistant</p>
        
        <div className="relative inline-block mt-8">
          <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full animate-pulse duration-[4000ms]"></div>
          <AymenBrain className="scale-125 hover:scale-135 transition-transform duration-700" />
        </div>
      </div>

      {/* Form Section */}
      <div className="space-y-6 z-10 w-full max-w-sm mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative group">
            <Input 
              type="email" 
              required
              placeholder="البريد الإلكتروني" 
              className="bg-white/[0.03] backdrop-blur-md border-white/10 h-14 pr-12 text-right rounded-2xl focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 text-white"
            />
            <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
          </div>
          
          <div className="relative group">
            <Input 
              type={showPassword ? "text" : "password"} 
              required
              placeholder="كلمة المرور" 
              className="bg-white/[0.03] backdrop-blur-md border-white/10 h-14 pr-12 pl-12 text-right rounded-2xl focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 text-white"
            />
            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white transition-colors"
            >
              {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>

          <Button 
            disabled={isLoading}
            className="w-full h-14 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:opacity-90 text-white rounded-2xl font-bold text-lg shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-all active:scale-95 border border-white/10"
          >
            {isLoading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                <span className="tracking-wide">جاري الاتصال بالنواة...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span>ابدأ التجربة</span>
                <ArrowRight className="w-5 h-5 rotate-180" />
              </div>
            )}
          </Button>

          <div className="flex justify-between items-center px-2 pt-2">
            <button type="button" className="text-[11px] font-bold text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-wider">إنشاء حساب جديد</button>
            <button type="button" className="text-[11px] font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-wider">نسيت كلمة المرور؟</button>
          </div>
        </form>

        {/* Social Login */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <Button variant="outline" className="h-12 bg-white/5 border-white/10 rounded-xl hover:bg-white/10 text-white flex gap-2">
            <Chrome className="w-4 h-4 text-red-400" />
            <span className="text-xs">Google</span>
          </Button>
          <Button variant="outline" className="h-12 bg-white/5 border-white/10 rounded-xl hover:bg-white/10 text-white flex gap-2">
            <Apple className="w-4 h-4" />
            <span className="text-xs">Apple</span>
          </Button>
        </div>
      </div>

      <div className="text-center z-10 pb-4">
        <p className="text-[9px] text-gray-700 tracking-[0.5em] font-black uppercase">Powered by Quantum Neural Engine v3.0</p>
      </div>
    </div>
  );
}
