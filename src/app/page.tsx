
"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AymenBrain } from '@/components/AymenBrain';
import { Chrome, Apple, ArrowRight, Lock, Mail, EyeOff, Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login for MVP
    setTimeout(() => {
      router.push('/chat');
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full w-full p-8 justify-around relative overflow-hidden bg-[#0A0B14]">
      {/* Dynamic Background Effects */}
      <div className="absolute top-[-20%] left-[-20%] w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_rgba(102,153,255,0.05)_0%,_transparent_70%)] pointer-events-none"></div>
      <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-blue-900/10 to-transparent"></div>

      {/* Header / Logo Section */}
      <div className="text-center z-10 space-y-4">
        <h1 className="text-4xl font-light tracking-[0.2em] text-white">
          Aymen <span className="font-bold text-glow-blue">AI</span>
        </h1>
        <div className="relative inline-block mt-4">
          <div className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full animate-pulse"></div>
          <AymenBrain className="scale-125 drop-shadow-[0_0_30px_rgba(102,153,255,0.3)]" />
        </div>
      </div>

      {/* Form Section */}
      <div className="space-y-8 z-10 w-full max-w-sm mx-auto">
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative group">
            <Input 
              type="email" 
              required
              placeholder="البريد الإلكتروني" 
              className="bg-white/5 border-white/10 h-14 pr-12 text-right rounded-2xl focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-500"
            />
            <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
          </div>
          
          <div className="relative group">
            <Input 
              type={showPassword ? "text" : "password"} 
              required
              placeholder="كلمة المرور" 
              className="bg-white/5 border-white/10 h-14 pr-12 pl-12 text-right rounded-2xl focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-500"
            />
            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-400 transition-colors" />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
            >
              {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>

          <Button 
            disabled={isLoading}
            className="w-full h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-2xl font-bold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all active:scale-95"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>جاري تسجيل الدخول...</span>
              </div>
            ) : (
              "تسجيل الدخول"
            )}
          </Button>

          <div className="flex justify-between items-center px-2">
            <button type="button" className="text-xs text-blue-400 hover:underline">إنشاء حساب جديد</button>
            <button type="button" className="text-xs text-gray-400 hover:text-white">نسيت كلمة المرور؟</button>
          </div>
        </form>

        {/* Divider */}
        <div className="relative flex items-center gap-4 py-2">
          <div className="h-[1px] flex-1 bg-white/10"></div>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest">OR</span>
          <div className="h-[1px] flex-1 bg-white/10"></div>
        </div>

        {/* Social Login */}
        <div className="space-y-3">
          <Button variant="outline" className="w-full h-12 bg-white/5 border-white/10 rounded-2xl hover:bg-white/10 text-gray-300 flex items-center justify-center gap-3">
            <Chrome className="w-4 h-4" />
            <span>تسجيل الدخول باستخدام Google</span>
          </Button>
          <Button variant="outline" className="w-full h-12 bg-white/5 border-white/10 rounded-2xl hover:bg-white/10 text-gray-300 flex items-center justify-center gap-3">
            <Apple className="w-4 h-4" />
            <span>تسجيل الدخول باستخدام Apple</span>
          </Button>
        </div>
      </div>

      <div className="text-center">
        <p className="text-[10px] text-gray-600 tracking-widest uppercase">Developed by Future Systems v2.0</p>
      </div>
    </div>
  );
}
