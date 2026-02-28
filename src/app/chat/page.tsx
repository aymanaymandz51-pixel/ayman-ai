
"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  Mic, Send, Settings, Bot, Sparkles, FileText, Languages, 
  BarChart3, Trash2, Zap, Save, History as HistoryIcon, 
  ChevronLeft, Plus, Cpu, Globe, Code, Search, Lightbulb, 
  Mail, Shield, Terminal, LayoutGrid, X, Scale, FileCheck, Gavel
} from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { AymenBrain } from '@/components/AymenBrain';
import { aiChatAssistant } from '@/ai/flows/ai-chat-assistant-flow';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const LEGAL_TOOLS = [
  {
    name: "مساعد القضايا",
    tools: [
      { id: 'contract', label: 'مراجعة عقود', icon: FileCheck, color: 'text-emerald-400', desc: 'تحليل بنود العقود واكتشاف الثغرات' },
      { id: 'summarize_case', label: 'تلخيص قضية', icon: Zap, color: 'text-yellow-400', desc: 'اختصار ملفات القضايا الطويلة' },
    ]
  },
  {
    name: "صياغة قانونية",
    tools: [
      { id: 'pleading', label: 'صياغة لائحة', icon: FileText, color: 'text-blue-400', desc: 'كتابة لوائح اعتراضية ودعاوى' },
      { id: 'advice', label: 'استشارة فورية', icon: Lightbulb, color: 'text-purple-400', desc: 'رأي قانوني مبني على الأنظمة' },
    ]
  }
];

export default function ChatPage() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showNeuralHub, setShowNeuralHub] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages, isLoading]);

  const handleSend = async (content: string = input, actionId?: string) => {
    const textToSend = content.trim();
    if (!textToSend || isLoading || !user) return;
    
    const newMessages = [...messages, { role: 'user', content: textToSend } as const];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    if (showNeuralHub) setShowNeuralHub(false);

    try {
      // Logic for different tools could be more complex, but for MVP we use the general assistant
      const res = await aiChatAssistant({ query: textToSend });
      setMessages([...newMessages, { role: 'ai', content: res.response }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'ai', content: "عذراً، النواة القانونية تواجه ضغطاً حالياً. حاول مجدداً." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveChat = () => {
    if (messages.length === 0 || !user) return;
    
    const sessionsRef = collection(db, 'users', user.uid, 'chatSessions');
    addDocumentNonBlocking(sessionsRef, {
      userId: user.uid,
      title: messages[0].content.substring(0, 30) + "...",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      messages: messages
    });
    
    toast({ title: "تم الحفظ بأمان", description: "تم تشفير المحادثة وحفظها في سلك القانوني." });
  };

  if (isUserLoading || !user) return null;

  return (
    <div className="flex flex-col h-full w-full bg-[#080911] relative overflow-hidden font-cairo">
      {/* Dynamic Background */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-600/10 via-transparent to-transparent pointer-events-none"></div>

      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between z-40 glass-panel border-none rounded-b-[2rem] border-b border-white/5">
        <div className="flex gap-1.5">
          <Link href="/settings" className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all border-none">
            <Settings className="w-5 h-5 text-gray-400" />
          </Link>
          <Link href="/history" className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all border-none">
            <HistoryIcon className="w-5 h-5 text-gray-400" />
          </Link>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-blue-500" />
            <h2 className="text-lg font-black tracking-tight text-white uppercase">Legal Core</h2>
          </div>
          <span className="text-[7px] text-blue-400 font-black tracking-[0.4em] mt-0.5">ENCRYPTED NODE</span>
        </div>

        <div className="flex gap-1.5">
          <button onClick={handleSaveChat} className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all border-none">
            <Save className="w-5 h-5 text-gray-400" />
          </button>
          <button onClick={() => setMessages([])} className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all border-none">
            <Trash2 className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <ScrollArea ref={scrollRef} className="flex-1 px-4 py-4 relative z-10">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in duration-1000">
            <AymenBrain className="scale-110" />
            <div className="space-y-3">
              <h3 className="text-3xl font-black text-white tracking-tighter leading-tight">
                مرحباً سيادة <br/> <span className="text-glow-blue text-blue-400">المحامي</span>
              </h3>
              <p className="text-[10px] text-gray-500 font-bold tracking-widest uppercase px-12">
                نظامك القانوني جاهز ومشفر بالكامل. كيف يمكنني مساعدتك اليوم؟
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-10">
            {messages.map((m, i) => (
              <div key={i} className={`flex w-full ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4 duration-500`}>
                <div className={`max-w-[85%] p-5 rounded-[2rem] flex flex-col gap-2 relative ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white/[0.04] backdrop-blur-2xl text-white rounded-tl-none border border-white/5'
                }`}>
                  <div className="flex items-center gap-1.5 opacity-40">
                    <span className="text-[7px] font-black uppercase tracking-[0.2em]">
                      {m.role === 'user' ? 'LAWYER' : 'LEGAL AI'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-right font-bold whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex w-full justify-start animate-in fade-in">
                <div className="p-5 rounded-[2rem] bg-white/[0.02] text-white rounded-tl-none flex items-center gap-3 border border-white/5">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                  <span className="text-[9px] font-black text-blue-400/80 uppercase tracking-widest">Analyzing Law...</span>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Mobile Bottom Bar */}
      <div className="p-6 pt-2 bg-gradient-to-t from-[#080911] to-transparent z-30">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowNeuralHub(true)}
            className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center bg-blue-500/10 border-blue-500/20 active:scale-90 transition-all"
          >
            <LayoutGrid className="w-6 h-6 text-blue-500" />
          </button>

          <div className="flex-1 bg-white/[0.04] backdrop-blur-3xl h-14 rounded-[1.8rem] flex items-center px-5 gap-3 border border-white/5 focus-within:border-blue-500/40 transition-all">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اكتب استشارتك أو نص العقد..."
              className="bg-transparent border-none outline-none flex-1 text-xs text-right text-white placeholder:text-gray-600 font-bold"
            />
            <button 
              disabled={isLoading || !input.trim()}
              onClick={() => handleSend()}
              className="text-blue-500 disabled:opacity-20 active:scale-90 transition-all"
            >
              <Send className="w-5 h-5 rotate-45" />
            </button>
          </div>
          
          <button className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center active:scale-90 transition-all shadow-[0_10px_25px_rgba(37,99,235,0.3)]">
            <Mic className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Legal Tools Overlay */}
      {showNeuralHub && (
        <div className="fixed inset-0 z-50 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowNeuralHub(false)}></div>
           <div className="absolute inset-x-0 bottom-0 max-h-[75vh] bg-[#0A0B14] rounded-t-[3rem] border-t border-white/10 p-6 pt-8 overflow-y-auto animate-in slide-in-from-bottom-full duration-500">
              <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-8"></div>
              
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black text-white tracking-tight">الأدوات القانونية</h3>
                <button onClick={() => setShowNeuralHub(false)} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="space-y-8 pb-10">
                {LEGAL_TOOLS.map((cat, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="text-[9px] font-black text-blue-500 uppercase tracking-[0.4em] px-2">{cat.name}</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {cat.tools.map((tool) => (
                        <button 
                          key={tool.id}
                          onClick={() => {
                            let prefix = "";
                            if (tool.id === 'contract') prefix = "راجع هذا العقد قانونياً: ";
                            if (tool.id === 'summarize_case') prefix = "لخص تفاصيل هذه القضية: ";
                            if (tool.id === 'pleading') prefix = "صغ لائحة اعتراضية لـ: ";
                            if (tool.id === 'advice') prefix = "ما هو الرأي القانوني في: ";
                            setInput(prefix);
                            setShowNeuralHub(false);
                          }}
                          className="glass-panel p-4 rounded-2xl border-white/5 flex items-center gap-4 text-right active:scale-95 transition-all"
                        >
                          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                            <tool.icon className={`w-6 h-6 ${tool.color}`} />
                          </div>
                          <div className="flex-1">
                            <h5 className="text-sm font-black text-white">{tool.label}</h5>
                            <p className="text-[9px] text-gray-500 font-bold mt-0.5 uppercase">{tool.desc}</p>
                          </div>
                          <ChevronLeft className="w-4 h-4 text-gray-700" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
