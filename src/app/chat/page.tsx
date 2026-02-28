"use client";

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Send, Bot, Sparkles, FileText, Languages, 
  BarChart3, Trash2, Zap, Save, History as HistoryIcon, 
  ChevronLeft, Plus, Cpu, Globe, Code, Search, Lightbulb, 
  Mail, Shield, Terminal, LayoutGrid, X, Rocket, Palette, 
  Megaphone, GraduationCap, HeartPulse, Plane, BookOpen,
  Laptop, Database, PenTool, Share2, Headphones, Video,
  Briefcase, UserCheck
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
      { id: 'writing', label: 'كاتب محتوى إبداعي', icon: Palette, color: 'text-pink-400', desc: 'مقالات، سيناريوهات، وقصص ملهمة' },
      { id: 'seo', label: 'خبير محركات البحث', icon: Rocket, color: 'text-orange-400', desc: 'كلمات مفتاحية وتحسين رانك' },
      { id: 'social', label: 'صانع ترندات', icon: Megaphone, color: 'text-blue-400', desc: 'منشورات جذابة لكل المنصات' },
      { id: 'script', label: 'كاتب فيديو', icon: Video, color: 'text-red-400', desc: 'سكربتات تيك توك ويوتيوب' },
    ]
  },
  {
    name: "التقنية والبرمجة",
    tools: [
      { id: 'coding', label: 'عبقري الكود', icon: Code, color: 'text-emerald-400', desc: 'كتابة وتصحيح وشرح الأكواد' },
      { id: 'terminal', label: 'مهندس برومبت', icon: Terminal, color: 'text-purple-400', desc: 'صياغة أوامر AI فائقة الدقة' },
      { id: 'db', label: 'خبير قواعد بيانات', icon: Database, color: 'text-blue-500', desc: 'تصميم استعلامات SQL معقدة' },
      { id: 'tech_advisor', label: 'مستشار تقني', icon: Laptop, color: 'text-cyan-400', desc: 'خطط معمارية برمجية متطورة' },
    ]
  },
  {
    name: "الأعمال والإنتاجية",
    tools: [
      { id: 'business', label: 'محلل استراتيجي', icon: Briefcase, color: 'text-blue-600', desc: 'خطط عمل ودراسات جدوى' },
      { id: 'email', label: 'رسائل VIP', icon: Mail, color: 'text-yellow-500', desc: 'رسائل بريد إلكتروني رسمية' },
      { id: 'summarize', label: 'ملخص فائق', icon: Zap, color: 'text-indigo-400', desc: 'تلخيص كتب وأبحاث ضخمة' },
    ]
  },
  {
    name: "الأكاديمية والبحث",
    tools: [
      { id: 'research', label: 'باحث أكاديمي', icon: GraduationCap, color: 'text-emerald-500', desc: 'مساعدة في الأطروحات والأبحاث' },
      { id: 'translate', label: 'مترجم احترافي', icon: Globe, color: 'text-blue-400', desc: 'ترجمة دقيقة لـ 100 لغة' },
      { id: 'tutor', label: 'معلم خصوصي', icon: BookOpen, color: 'text-purple-500', desc: 'شرح مبسط لأي مفهوم علمي' },
    ]
  },
  {
    name: "نمط الحياة والصحة",
    tools: [
      { id: 'health', label: 'مستشار لياقة', icon: HeartPulse, color: 'text-rose-400', desc: 'جداول تغذية وتمارين ذكية' },
      { id: 'travel', label: 'مخطط رحلات', icon: Plane, color: 'text-blue-300', desc: 'مسارات سفر اقتصادية وممتعة' },
      { id: 'coach', label: 'مدرب شخصي', icon: UserCheck, color: 'text-amber-500', desc: 'نصائح تطوير ذات وعادات' },
    ]
  }
];

export default function ChatPage() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showToolsHub, setShowToolsHub] = useState(false);
  const [toolsSearch, setToolsSearch] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();

  const filteredToolsCategories = useMemo(() => {
    if (!toolsSearch) return AI_TOOLS_CATEGORIES;
    return AI_TOOLS_CATEGORIES.map(cat => ({
      ...cat,
      tools: cat.tools.filter(t => 
        t.label.toLowerCase().includes(toolsSearch.toLowerCase()) || 
        t.desc.toLowerCase().includes(toolsSearch.toLowerCase())
      )
    })).filter(cat => cat.tools.length > 0);
  }, [toolsSearch]);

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
      setMessages([...newMessages, { role: 'ai', content: "عذراً، النواة العصبية تواجه ضغطاً تقنياً. يرجى المحاولة بعد لحظات." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveChat = () => {
    if (messages.length === 0 || !user) return;
    
    const sessionsRef = collection(db, 'users', user.uid, 'chatSessions');
    addDocumentNonBlocking(sessionsRef, {
      userId: user.uid,
      title: messages[0].content.substring(0, 40) + "...",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      messages: messages
    });
    
    toast({ title: "تم الحفظ بنجاح", description: "تم تشفير المحادثة وحفظها في أرشيفك العصبي." });
  };

  const clearChat = () => {
    setMessages([]);
    toast({ title: "تنظيف الذاكرة", description: "تم مسح الجلسة الحالية بنجاح." });
  };

  if (isUserLoading || !user) return null;

  return (
    <div className="flex flex-col h-full w-full bg-[#080911] relative overflow-hidden font-cairo select-none">
      {/* Dynamic Background Glow */}
      <div className="absolute top-0 inset-x-0 h-96 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.18)_0%,_transparent_70%)] pointer-events-none"></div>

      {/* Modern Top Header */}
      <div className="px-5 py-4 flex items-center justify-between z-40 glass-panel border-none rounded-b-[2.5rem] border-b border-white/5 shadow-2xl">
        <button onClick={clearChat} className="w-11 h-11 rounded-2xl bg-red-500/10 flex items-center justify-center active:scale-90 transition-all border border-red-500/10">
          <Trash2 className="w-5 h-5 text-red-400" />
        </button>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
            <h2 className="text-xl font-black tracking-tight text-white uppercase drop-shadow-lg">أيمن Ultra</h2>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[7px] text-gray-500 font-black tracking-[0.4em] uppercase">Engine v4.0 Active</span>
          </div>
        </div>

        <button onClick={handleSaveChat} className="w-11 h-11 rounded-2xl bg-emerald-500/10 flex items-center justify-center active:scale-90 transition-all border border-emerald-500/10">
          <Save className="w-5 h-5 text-emerald-400" />
        </button>
      </div>

      {/* Main Chat Area */}
      <ScrollArea ref={scrollRef} className="flex-1 px-4 py-4 relative z-10">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[65vh] text-center space-y-10 animate-in fade-in duration-700">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full animate-pulse"></div>
              <AymenBrain className="scale-125" />
            </div>
            
            <div className="space-y-4 px-8">
              <h3 className="text-4xl font-black text-white tracking-tighter leading-tight">
                ماذا سننجز <br/> <span className="text-glow-blue text-blue-400">اليوم؟</span>
              </h3>
              <p className="text-[11px] text-gray-500 font-bold tracking-widest uppercase leading-relaxed max-w-[280px] mx-auto">
                اختر أداة من آلاف الأدوات الذكية المتاحة لك الآن.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm px-6">
              <button onClick={() => setShowToolsHub(true)} className="glass-panel p-6 rounded-[2.5rem] flex flex-col items-center gap-4 border-blue-500/20 active:scale-95 transition-all shadow-blue-500/10 shadow-lg">
                <LayoutGrid className="w-8 h-8 text-blue-400" />
                <span className="text-[11px] font-black text-white uppercase tracking-wider">مركز الأدوات</span>
              </button>
              <button onClick={() => handleSend("اقترح علي فكرة تطبيق مبتكر لحل مشكلة عالمية")} className="glass-panel p-6 rounded-[2.5rem] flex flex-col items-center gap-4 active:scale-95 transition-all border-white/5">
                <Lightbulb className="w-8 h-8 text-yellow-400" />
                <span className="text-[11px] font-black text-white uppercase tracking-wider">إلهام ذكي</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 pb-16">
            {messages.map((m, i) => (
              <div key={i} className={`flex w-full ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-6 duration-500`}>
                <div className={`max-w-[88%] p-6 rounded-[2.5rem] flex flex-col gap-3 relative shadow-2xl transition-all ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-tr-none shadow-blue-900/20' 
                    : 'bg-white/[0.05] backdrop-blur-3xl text-white rounded-tl-none border border-white/10'
                }`}>
                  <div className="flex items-center gap-2 opacity-30">
                    {m.role === 'ai' && <Bot className="w-3 h-3" />}
                    <span className="text-[8px] font-black uppercase tracking-[0.2em]">
                      {m.role === 'user' ? 'ME' : 'ULTRA CORE'}
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-right font-bold whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex w-full justify-start animate-in fade-in">
                <div className="p-6 rounded-[2.5rem] bg-white/[0.03] text-white rounded-tl-none flex items-center gap-4 border border-white/5 shadow-xl">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0s]"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                  <span className="text-[10px] font-black text-blue-400/80 uppercase tracking-widest">Processing Data...</span>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Input Section */}
      <div className="p-6 pt-2 bg-gradient-to-t from-[#080911] via-[#080911]/95 to-transparent z-30 pb-24">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowToolsHub(true)}
            className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center bg-blue-500/10 border-blue-500/20 active:scale-90 transition-all shadow-lg"
          >
            <Plus className="w-7 h-7 text-blue-500" />
          </button>

          <div className="flex-1 bg-white/[0.05] backdrop-blur-3xl h-14 rounded-[2rem] flex items-center px-5 gap-3 border border-white/10 focus-within:border-blue-500/50 transition-all shadow-inner">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اطلب أي شيء... كود، مقال، استشارة"
              className="bg-transparent border-none outline-none flex-1 text-[13px] text-right text-white placeholder:text-gray-600 font-bold"
            />
            <button 
              disabled={isLoading || !input.trim()}
              onClick={() => handleSend()}
              className="text-blue-500 disabled:opacity-20 active:scale-90 transition-all"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Tools Hub Modal */}
      {showToolsHub && (
        <div className="fixed inset-0 z-[100] animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setShowToolsHub(false)}></div>
           <div className="absolute inset-x-0 bottom-0 max-h-[90vh] bg-[#0A0B14] rounded-t-[3.5rem] border-t border-white/10 p-6 pt-8 overflow-hidden flex flex-col animate-in slide-in-from-bottom-full duration-500 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.8)]">
              <div className="w-14 h-1.5 bg-white/10 rounded-full mx-auto mb-8 shrink-0"></div>
              
              <div className="flex items-center justify-between mb-8 px-2 shrink-0">
                <div className="text-right">
                  <h3 className="text-3xl font-black text-white tracking-tight">قبو الأدوات Ultra</h3>
                  <p className="text-[11px] text-blue-500 font-black uppercase mt-1.5 tracking-widest">Multi-Dimensional Library</p>
                </div>
                <button onClick={() => setShowToolsHub(false)} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 active:scale-90">
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              {/* Tools Search */}
              <div className="relative mb-8 px-2 shrink-0">
                <input 
                  value={toolsSearch}
                  onChange={(e) => setToolsSearch(e.target.value)}
                  placeholder="ابحث بين آلاف الإمكانيات..."
                  className="w-full bg-white/[0.04] border border-white/10 h-14 pr-12 text-right text-xs text-white rounded-2xl focus:ring-2 focus:ring-blue-500/40 outline-none transition-all"
                />
                <Search className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              </div>

              <ScrollArea className="flex-1 pb-10">
                <div className="space-y-12 px-2 pb-12">
                  {filteredToolsCategories.map((cat, idx) => (
                    <div key={idx} className="space-y-5">
                      <h4 className="text-[11px] font-black text-blue-500 uppercase tracking-[0.4em] mr-1 flex items-center gap-2">
                        {cat.name}
                        <div className="h-[1px] flex-1 bg-blue-500/20"></div>
                      </h4>
                      <div className="grid grid-cols-1 gap-4">
                        {cat.tools.map((tool) => (
                          <button 
                            key={tool.id}
                            onClick={() => {
                              let prefix = "";
                              if (tool.id === 'writing') prefix = "اكتب لي مقالاً احترافياً عن: ";
                              if (tool.id === 'coding') prefix = "ساعدني في كتابة كود برمجي بلغة Python لـ: ";
                              if (tool.id === 'summarize') prefix = "قم بتلخيص هذا النص بشكل ذكي وعميق: ";
                              if (tool.id === 'seo') prefix = "حلل هذا المحتوى وقدم لي استراتيجية SEO لـ: ";
                              if (tool.id === 'translate') prefix = "ترجم هذا النص ترجمة احترافية إلى العربية: ";
                              if (tool.id === 'research') prefix = "قم بعمل بحث أكاديمي مصغر حول: ";
                              if (tool.id === 'health') prefix = "صمم لي برنامجاً غذائياً ورياضياً لـ: ";
                              if (tool.id === 'travel') prefix = "خطط لي رحلة سياحية متكاملة إلى: ";
                              setInput(prefix);
                              setShowToolsHub(false);
                            }}
                            className="glass-panel p-5 rounded-[2rem] border-white/5 flex items-center gap-5 text-right active:scale-95 transition-all hover:bg-white/10 group shadow-lg"
                          >
                            <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center shadow-xl group-hover:bg-blue-500/10 transition-colors">
                              <tool.icon className={`w-8 h-8 ${tool.color}`} />
                            </div>
                            <div className="flex-1">
                              <h5 className="text-[15px] font-black text-white">{tool.label}</h5>
                              <p className="text-[10px] text-gray-500 font-bold mt-1.5 uppercase leading-relaxed">{tool.desc}</p>
                            </div>
                            <ChevronLeft className="w-5 h-5 text-gray-800 group-hover:text-blue-500" />
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
           </div>
        </div>
      )}
    </div>
  );
}
