"use client";

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AymenBrain } from '@/components/AymenBrain';
import { Chrome, Apple, ArrowLeft, Lock, Mail, EyeOff, Eye, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser, initiateEmailSignIn, initiateEmailSignUp } from '@/firebase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (user) {
      router.push('/chat');
    }
  }, [user, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      initiateEmailSignUp(auth, email, password);
    } else {
      initiateEmailSignIn(auth, email, password);
    }
  };

  if (isUserLoading) return null;

  return (
    <div className="flex flex-col h-full w-full p-6 justify-between relative overflow-hidden bg-[#05060B]">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_20%,_rgba(59,130,246,0.15)_0%,_transparent_60%)] pointer-events-none"></div>
      
      <div className="text-center z-10 pt-10 animate-in fade-in slide-in-from-top-6 duration-1000">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-[9px] text-blue-400 font-black uppercase tracking-widest mb-6">
          <ShieldCheck className="w-3.5 h-3.5" />
          تشفير عسكري لحماية خصوصيتك
        </div>
        <h1 className="text-5xl font-black tracking-tighter text-white mb-2 font-cairo">
          أيمن <span className="text-glow-blue bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-600">Ultra</span>
        </h1>
        <p className="text-gray-500 text-[10px] font-bold tracking-[0.3em] uppercase">الذكاء الاصطناعي بلا حدود</p>
        
        <div className="relative inline-block mt-8">
          <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full animate-pulse"></div>
          <AymenBrain className="scale-105 animate-float" />
        </div>
      </div>

      <div className="space-y-6 z-10 w-full max-w-sm mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative group">
            <Input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="البريد الإلكتروني" 
              className="bg-white/[0.04] backdrop-blur-xl border-white/10 h-16 pr-14 text-right rounded-[2rem] focus:ring-2 focus:ring-blue-500/40 transition-all placeholder:text-gray-600 text-white font-bold group-hover:border-white/20"
            />
            <Mail className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-hover:text-blue-400 transition-colors" />
          </div>
          
          <div className="relative group">
            <Input 
              type={showPassword ? "text" : "password"} 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="كلمة المرور" 
              className="bg-white/[0.04] backdrop-blur-xl border-white/10 h-16 pr-14 pl-14 text-right rounded-[2rem] focus:ring-2 focus:ring-blue-500/40 transition-all placeholder:text-gray-600 text-white font-bold group-hover:border-white/20"
            />
            <Lock className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-hover:text-blue-400 transition-colors" />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white"
            >
              {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </div>

          <Button 
            className="w-full h-16 bg-gradient-to-r from-blue-600 to-indigo-700 hover:opacity-90 text-white rounded-[2rem] font-black text-lg shadow-[0_15px_40px_rgba(37,99,235,0.4)] transition-all active:scale-95 border border-white/10"
          >
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 fill-current" />
              <span className="font-bold">{isSignUp ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}</span>
              <ArrowLeft className="w-5 h-5" />
            </div>
          </Button>

          <div className="flex justify-between items-center px-4 pt-2">
            <button 
              type="button" 
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[11px] font-black text-blue-400 uppercase tracking-wider hover:underline"
            >
              {isSignUp ? 'لديك حساب بالفعل؟' : 'فتح حساب جديد'}
            </button>
            <button type="button" className="text-[11px] font-black text-gray-600 uppercase tracking-wider">نسيت السر؟</button>
          </div>
        </form>

        <div className="flex items-center gap-4 px-2 pt-2">
          <div className="h-[1px] flex-1 bg-white/5"></div>
          <span className="text-[10px] text-gray-700 font-black uppercase">التشفير العصبي مفعّل</span>
          <div className="h-[1px] flex-1 bg-white/5"></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" className="h-14 bg-white/5 border-white/10 rounded-2xl hover:bg-white/10 text-white flex gap-3 transition-all active:scale-95">
            <Chrome className="w-5 h-5 text-red-500" />
            <span className="text-xs font-bold">Google</span>
          </Button>
          <Button variant="outline" className="h-14 bg-white/5 border-white/10 rounded-2xl hover:bg-white/10 text-white flex gap-3 transition-all active:scale-95">
            <Apple className="w-5 h-5" />
            <span className="text-xs font-bold">Apple</span>
          </Button>
        </div>
      </div>

      <div className="text-center pb-6">
        <p className="text-[8px] text-gray-800 tracking-[0.5em] font-black uppercase">Aymen Ultra AI - Next-Gen Privacy</p>
      </div>
    </div>
  );
}
