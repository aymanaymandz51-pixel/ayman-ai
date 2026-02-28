"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Mic, Send, Settings, Bot, Sparkles, FileText, Languages, 
  BarChart3, Trash2, Zap, Save, History as HistoryIcon, 
  ChevronLeft, Plus, Cpu, Globe, Code, Search, Lightbulb, 
  Mail, Shield, Terminal, LayoutGrid, X, Scale, FileCheck, Gavel,
  ShieldAlert, BookOpen, Briefcase, UserCheck, Rocket, Palette, Megaphone
} from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { AymenBrain } from '@/components/AymenBrain';
import { aiChatAssistant } from '@/ai/flows/ai-chat-assistant-flow';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const AI_TOOLS_CATEGORIES = [
  {
    name: "الإبداع والمحتوى",
    tools: [
      { id: 'writing', label: 'كاتب محتوى', icon: Palette, color: 'text-pink-400', desc: 'كتابة مقالات، قصص، وسيناريوهات' },
      { id: 'seo', label: 'خبير SEO', icon: Rocket, color: 'text-orange-400', desc: 'تحسين المحتوى لمحركات البحث' },
      { id: 'social', label: 'سوشيال ميديا', icon: Megaphone, color: 'text-blue-400', desc: 'إنشاء منشورات جذابة' },
    ]
  },
  {
    name: "التقنية والبرمجة",
    tools: [
      { id: 'coding', label: 'مساعد كود', icon: Code, color: 'text-emerald-400', desc: 'كتابة وتصحيح الأكواد البرمجية' },
      { id: 'terminal', label: 'مهندس أوامر', icon: Terminal, color: 'text-purple-400', desc: 'صياغة أوامر (Prompts) احترافية' },
      { id: 'data', label: 'محلل بيانات', icon: BarChart3, color: 'text-cyan-400', desc: 'استخراج رؤى من البيانات' },
    ]
  },
  {
    name: "الأعمال والإنتاجية",
    tools: [
      { id: 'business', label: 'استشاري أعمال', icon: Briefcase, color: 'text-blue-500', desc: 'خطط عمل واستراتيجيات نمو' },
      { id: 'email', label: 'رسائل احترافية', icon: Mail, color: 'text-yellow-400', desc: 'صياغة رسائل بريد رسمية' },
      { id: 'summarize', label: 'تلخيص ذكي', icon: Zap, color: 'text-indigo-400', desc: 'اختصار المقالات والكتب الطويلة' },
    ]
  }
];

export default function ChatPage() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showToolsHub, setShowToolsHub] = useState(false);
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

  const handleSend = async (content: string = input) => {
    const textToSend = content.trim();
    if (!textToSend || isLoading || !user) return;
    
    const newMessages = [...messages, { role: 'user', content: textToSend } as const];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    if (showToolsHub) setShowToolsHub(false);

    try {
      const res = await aiChatAssistant({ query: textToSend });
      setMessages([...newMessages, { role: 'ai', content: res.response }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'ai', content: "عذراً، النواة تواجه ضغطاً حالياً. حاول مجدداً." }]);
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
    
    toast({ title: "تم الحفظ بنجاح", description: "تم تشفير المحادثة وحفظها في سحابك الخاص." });
  };

  const clearChat = () => {
    setMessages([]);
    toast({ title: "تم التطهير", description: "تم مسح المحادثة الحالية من الذاكرة." });
  };

  if (isUserLoading || !user) return null;

  return (
    <div className="flex flex-col h-full w-full bg-[#080911] relative overflow-hidden font-cairo">
      <div className="absolute top-0 inset-x-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.15)_0%,_transparent_70%)] pointer-events-none"></div>

      <div className="px-5 py-4 flex items-center justify-between z-40 glass-panel border-none rounded-b-[2rem] border-b border-white/5">
        <button onClick={clearChat} className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all border-none">
          <Trash2 className="w-5 h-5 text-red-400" />
        </button>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-500 animate-pulse" />
            <h2 className="text-lg font-black tracking-tight text-white uppercase">أيمن Ultra</h2>
          </div>
          <span className="text-[7px] text-gray-500 font-black tracking-[0.4em] mt-0.5 uppercase">Neural Intelligence</span>
        </div>

        <button onClick={handleSaveChat} className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all border-none">
          <Save className="w-5 h-5 text-emerald-400" />
        </button>
      </div>

      <ScrollArea ref={scrollRef} className="flex-1 px-4 py-4 relative z-10">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in duration-1000">
            <AymenBrain className="scale-110" />
            <div className="space-y-3">
              <h3 className="text-3xl font-black text-white tracking-tighter leading-tight">
                مرحباً بك في <br/> <span className="text-glow-blue text-blue-400">أيمن Ultra</span>
              </h3>
              <p className="text-[10px] text-gray-500 font-bold tracking-widest uppercase px-12">
                مساعدك الذكي الخارق لكل المهام. اختر أداة للبدء.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 w-full max-w-xs px-4">
              <button onClick={() => setShowToolsHub(true)} className="glass-panel p-5 rounded-3xl flex flex-col items-center gap-3 border-blue-500/20 active:scale-95 transition-all">
                <LayoutGrid className="w-7 h-7 text-blue-400" />
                <span className="text-[10px] font-black text-white uppercase tracking-wider">مركز الأدوات</span>
              </button>
              <button onClick={() => handleSend("اقترح علي 5 أفكار لمشاريع تقنية مبتكرة")} className="glass-panel p-5 rounded-3xl flex flex-col items-center gap-3 active:scale-95 transition-all">
                <Lightbulb className="w-7 h-7 text-yellow-400" />
                <span className="text-[10px] font-black text-white uppercase tracking-wider">أفكار ذكية</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-12">
            {messages.map((m, i) => (
              <div key={i} className={`flex w-full ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4 duration-500`}>
                <div className={`max-w-[85%] p-5 rounded-[2.2rem] flex flex-col gap-2 relative shadow-2xl ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-tr-none' 
                    : 'bg-white/[0.04] backdrop-blur-3xl text-white rounded-tl-none border border-white/10'
                }`}>
                  <div className="flex items-center gap-1.5 opacity-40">
                    <span className="text-[7px] font-black uppercase tracking-[0.2em]">
                      {m.role === 'user' ? 'USER' : 'ULTRA AI'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-right font-bold whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex w-full justify-start animate-in fade-in">
                <div className="p-5 rounded-[2rem] bg-white/[0.02] text-white rounded-tl-none flex items-center gap-3 border border-white/5 shadow-xl">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                  <span className="text-[9px] font-black text-blue-400/80 uppercase tracking-widest">Neural Processing...</span>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      <div className="p-6 pt-2 bg-gradient-to-t from-[#080911] to-transparent z-30">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowToolsHub(true)}
            className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center bg-blue-500/10 border-blue-500/20 active:scale-90 transition-all shadow-lg"
          >
            <Plus className="w-7 h-7 text-blue-500" />
          </button>

          <div className="flex-1 bg-white/[0.04] backdrop-blur-3xl h-14 rounded-[1.8rem] flex items-center px-5 gap-3 border border-white/10 focus-within:border-blue-500/50 transition-all shadow-inner">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اكتب فكرة، كود، أو أي سؤال..."
              className="bg-transparent border-none outline-none flex-1 text-xs text-right text-white placeholder:text-gray-600 font-bold"
            />
            <button 
              disabled={isLoading || !input.trim()}
              onClick={() => handleSend()}
              className="text-blue-500 disabled:opacity-20 active:scale-90 transition-all"
            >
              <Send className="w-6 h-6 rotate-45" />
            </button>
          </div>
        </div>
      </div>

      {showToolsHub && (
        <div className="fixed inset-0 z-50 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setShowToolsHub(false)}></div>
           <div className="absolute inset-x-0 bottom-0 max-h-[85vh] bg-[#0A0B14] rounded-t-[3rem] border-t border-white/10 p-6 pt-8 overflow-y-auto animate-in slide-in-from-bottom-full duration-500">
              <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-8"></div>
              
              <div className="flex items-center justify-between mb-10 px-2">
                <div className="text-right">
                  <h3 className="text-2xl font-black text-white tracking-tight">مركز الأدوات Ultra</h3>
                  <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">Multi-Dimensional Intelligence</p>
                </div>
                <button onClick={() => setShowToolsHub(false)} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="space-y-10 pb-12">
                {AI_TOOLS_CATEGORIES.map((cat, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em] px-2">{cat.name}</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {cat.tools.map((tool) => (
                        <button 
                          key={tool.id}
                          onClick={() => {
                            let prefix = "";
                            if (tool.id === 'writing') prefix = "اكتب لي محتوى إبداعي عن: ";
                            if (tool.id === 'coding') prefix = "ساعدني في كتابة كود برمجي لـ: ";
                            if (tool.id === 'summarize') prefix = "لخص لي هذا النص بشكل ذكي: ";
                            if (tool.id === 'seo') prefix = "حلل هذا المحتوى وقدم لي نصائح SEO لـ: ";
                            if (tool.id === 'email') prefix = "اكتب لي رسالة بريد إلكتروني رسمية بخصوص: ";
                            if (tool.id === 'business') prefix = "قدم لي استشارة أعمال متخصصة حول: ";
                            setInput(prefix);
                            setShowToolsHub(false);
                          }}
                          className="glass-panel p-5 rounded-[1.8rem] border-white/5 flex items-center gap-5 text-right active:scale-95 transition-all hover:bg-white/5"
                        >
                          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shadow-lg">
                            <tool.icon className={`w-7 h-7 ${tool.color}`} />
                          </div>
                          <div className="flex-1">
                            <h5 className="text-sm font-black text-white">{tool.label}</h5>
                            <p className="text-[9px] text-gray-500 font-bold mt-1 uppercase leading-relaxed">{tool.desc}</p>
                          </div>
                          <ChevronLeft className="w-5 h-5 text-gray-800" />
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
