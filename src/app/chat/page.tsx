"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Mic, Send, Settings, Bot, Sparkles, FileText, Languages, 
  BarChart3, Trash2, Zap, Save, History as HistoryIcon, 
  ChevronLeft, Plus, Cpu, Globe, Code, Search, Lightbulb, 
  Mail, Shield, Terminal, LayoutGrid, X, Scale, FileCheck, Gavel,
  ShieldAlert, BookOpen, Briefcase, UserCheck
} from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { AymenBrain } from '@/components/AymenBrain';
import { aiChatAssistant } from '@/ai/flows/ai-chat-assistant-flow';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const LEGAL_TOOLS_CATEGORIES = [
  {
    name: "التقاضي والدفاع",
    tools: [
      { id: 'pleading', label: 'صياغة لائحة', icon: FileText, color: 'text-blue-400', desc: 'كتابة لوائح اعتراضية ودعاوى' },
      { id: 'defense', label: 'مذكرة دفاع', icon: ShieldAlert, color: 'text-red-400', desc: 'إعداد دفوع قانونية قوية' },
      { id: 'evidence', label: 'تحليل أدلة', icon: Search, color: 'text-orange-400', desc: 'تقييم قوة الأدلة والقرائن' },
    ]
  },
  {
    name: "العقود والشركات",
    tools: [
      { id: 'contract_review', label: 'مراجعة عقود', icon: FileCheck, color: 'text-emerald-400', desc: 'تحليل بنود العقود واكتشاف الثغرات' },
      { id: 'contract_draft', label: 'صياغة عقد', icon: Gavel, color: 'text-purple-400', desc: 'إنشاء مسودة عقد من الصفر' },
      { id: 'compliance', label: 'الالتزام', icon: Shield, color: 'text-blue-500', desc: 'مراجعة مطابقة الأنظمة' },
    ]
  },
  {
    name: "الأبحاث والتلخيص",
    tools: [
      { id: 'summarize', label: 'تلخيص ملف', icon: Zap, color: 'text-yellow-400', desc: 'اختصار ملفات القضايا الطويلة' },
      { id: 'research', label: 'بحث نظامي', icon: BookOpen, color: 'text-cyan-400', desc: 'البحث في المواد والأنظمة' },
      { id: 'consult', label: 'استشارة فورية', icon: Lightbulb, color: 'text-pink-400', desc: 'رأي قانوني مبني على الأنظمة' },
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
    
    toast({ title: "تم الحفظ بأمان", description: "تم تشفير المحادثة وحفظها في الأرشيف القانوني." });
  };

  if (isUserLoading || !user) return null;

  return (
    <div className="flex flex-col h-full w-full bg-[#080911] relative overflow-hidden font-cairo">
      {/* Dynamic Background */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-600/10 via-transparent to-transparent pointer-events-none"></div>

      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between z-40 glass-panel border-none rounded-b-[2rem] border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            <Shield className="w-3 h-3 text-blue-400" />
            <span className="text-[8px] font-black text-blue-400 uppercase tracking-widest">Secure Node</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-blue-500" />
            <h2 className="text-lg font-black tracking-tight text-white uppercase">Aymen Legal</h2>
          </div>
          <span className="text-[7px] text-gray-500 font-black tracking-[0.4em] mt-0.5">NEURAL AI ENGINE</span>
        </div>

        <div className="flex gap-1.5">
          <button onClick={handleSaveChat} className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center active:scale-90 transition-all border-none">
            <Save className="w-5 h-5 text-gray-400" />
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
                مرحباً بك في <br/> <span className="text-glow-blue text-blue-400">مختبر أيمن</span>
              </h3>
              <p className="text-[10px] text-gray-500 font-bold tracking-widest uppercase px-12">
                نظامك القانوني المحمي بالتشفير العصبي. اختر أداة للبدء.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
              <button onClick={() => setShowToolsHub(true)} className="glass-panel p-4 rounded-2xl flex flex-col items-center gap-2 border-blue-500/20">
                <LayoutGrid className="w-6 h-6 text-blue-400" />
                <span className="text-[9px] font-black text-white uppercase">مركز الأدوات</span>
              </button>
              <button onClick={() => handleSend("ما هي أحدث التعديلات في نظام المرافعات؟")} className="glass-panel p-4 rounded-2xl flex flex-col items-center gap-2">
                <BookOpen className="w-6 h-6 text-emerald-400" />
                <span className="text-[9px] font-black text-white uppercase">بحث نظامي</span>
              </button>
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
                      {m.role === 'user' ? 'COUNSELOR' : 'AYMEN AI'}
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
                  <span className="text-[9px] font-black text-blue-400/80 uppercase tracking-widest">Processing Case...</span>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Input Bar */}
      <div className="p-6 pt-2 bg-gradient-to-t from-[#080911] to-transparent z-30">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowToolsHub(true)}
            className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center bg-blue-500/10 border-blue-500/20 active:scale-90 transition-all"
          >
            <Plus className="w-6 h-6 text-blue-500" />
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
        </div>
      </div>

      {/* Tools Hub Overlay */}
      {showToolsHub && (
        <div className="fixed inset-0 z-50 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowToolsHub(false)}></div>
           <div className="absolute inset-x-0 bottom-0 max-h-[85vh] bg-[#0A0B14] rounded-t-[3rem] border-t border-white/10 p-6 pt-8 overflow-y-auto animate-in slide-in-from-bottom-full duration-500">
              <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-8"></div>
              
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black text-white tracking-tight">ترسانة المحامي الذكية</h3>
                <button onClick={() => setShowToolsHub(false)} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="space-y-8 pb-12">
                {LEGAL_TOOLS_CATEGORIES.map((cat, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em] px-2">{cat.name}</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {cat.tools.map((tool) => (
                        <button 
                          key={tool.id}
                          onClick={() => {
                            let prefix = "";
                            if (tool.id === 'contract_review') prefix = "راجع هذا العقد واستخرج الثغرات: ";
                            if (tool.id === 'contract_draft') prefix = "صغ مسودة عقد (بيع/إيجار/عمل) تتضمن: ";
                            if (tool.id === 'pleading') prefix = "صغ لائحة دعوى بخصوص: ";
                            if (tool.id === 'defense') prefix = "صغ مذكرة دفاع قانونية عن: ";
                            if (tool.id === 'summarize') prefix = "لخص هذه القضية بشكل قانوني دقيق: ";
                            if (tool.id === 'consult') prefix = "ما هو الرأي النظامي في: ";
                            setInput(prefix);
                            setShowToolsHub(false);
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
