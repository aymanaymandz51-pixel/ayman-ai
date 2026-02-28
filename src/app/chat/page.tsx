"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { 
  Mic, Send, Settings, Bot, Sparkles, FileText, Languages, 
  BarChart3, Trash2, Zap, Save, History as HistoryIcon, 
  ChevronLeft, Plus, Cpu, Globe, Code, Search, Lightbulb, 
  Mail, Shield, Terminal, LayoutGrid, X
} from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { AymenBrain } from '@/components/AymenBrain';
import { aiChatAssistant } from '@/ai/flows/ai-chat-assistant-flow';
import { aiContentGenerator } from '@/ai/flows/ai-content-generator-flow';
import { aiSummarizer } from '@/ai/flows/ai-summarizer';
import { aiTranslator } from '@/ai/flows/ai-translator-flow';
import { aiCodeAssistant } from '@/ai/flows/ai-code-assistant';
import { aiSeoOptimizer } from '@/ai/flows/ai-seo-optimizer';
import { toast } from '@/hooks/use-toast';

const TOOL_CATEGORIES = [
  {
    name: "إبداعي",
    tools: [
      { id: 'content', label: 'صانع المحتوى', icon: FileText, color: 'text-pink-400', desc: 'مقالات وقصص إبداعية' },
      { id: 'ideas', label: 'مولد الأفكار', icon: Lightbulb, color: 'text-yellow-400', desc: 'أفكار لمشاريعك القادمة' },
    ]
  },
  {
    name: "تقني",
    tools: [
      { id: 'code', label: 'مساعد البرمجة', icon: Terminal, color: 'text-blue-400', desc: 'كتابة وتصحيح الأكواد' },
      { id: 'seo', label: 'خبير SEO', icon: Search, color: 'text-emerald-400', desc: 'تحسين ظهور محتواك' },
    ]
  },
  {
    name: "إنتاجي",
    tools: [
      { id: 'summarize', label: 'التلخيص الذكي', icon: Zap, color: 'text-purple-400', desc: 'اختصار النصوص الطويلة' },
      { id: 'translate', label: 'مترجم عصبي', icon: Globe, color: 'text-indigo-400', desc: 'ترجمة فورية بـ 50 لغة' },
      { id: 'email', label: 'كاتب الإيميلات', icon: Mail, color: 'text-cyan-400', desc: 'مراسلات مهنية رسمية' },
    ]
  }
];

export default function ChatPage() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showNeuralHub, setShowNeuralHub] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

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
    if (!textToSend || isLoading) return;
    
    const newMessages = [...messages, { role: 'user', content: textToSend } as const];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    if (showNeuralHub) setShowNeuralHub(false);

    try {
      let result;
      // Routing logic based on tool or keyword detection
      if (actionId === 'code' || textToSend.toLowerCase().includes('كود') || textToSend.toLowerCase().includes('برمج')) {
        const res = await aiCodeAssistant({ codeQuery: textToSend });
        result = res.solution;
      } else if (actionId === 'seo' || textToSend.toLowerCase().includes('سيو')) {
        const res = await aiSeoOptimizer({ content: textToSend });
        result = res.optimizedStrategy;
      } else if (actionId === 'content' || textToSend.toLowerCase().includes('اكتب')) {
        const res = await aiContentGenerator({ prompt: textToSend });
        result = res.generatedContent;
      } else if (actionId === 'summarize' || textToSend.toLowerCase().includes('لخص')) {
        const res = await aiSummarizer({ text: textToSend });
        result = res.summary;
      } else if (actionId === 'translate' || textToSend.toLowerCase().includes('ترجم')) {
        const res = await aiTranslator({ text: textToSend, targetLanguage: 'Arabic' });
        result = res.translatedText;
      } else {
        const res = await aiChatAssistant({ query: textToSend });
        result = res.response;
      }
      
      setMessages([...newMessages, { role: 'ai', content: result }]);
    } catch (error) {
      console.error(error);
      setMessages([...newMessages, { role: 'ai', content: "عذراً، النواة العصبية مشغولة حالياً. يرجى المحاولة بعد قليل." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveChat = () => {
    if (messages.length === 0) {
      toast({ variant: "destructive", title: "تنبيه", description: "لا توجد بيانات لحفظها." });
      return;
    }
    const savedChats = JSON.parse(localStorage.getItem('aymen_saved_chats') || '[]');
    const newChat = {
      id: Date.now(),
      date: new Date().toLocaleString('ar-EG'),
      preview: messages[messages.length - 1].content.substring(0, 60) + "...",
      messages: messages
    };
    localStorage.setItem('aymen_saved_chats', JSON.stringify([newChat, ...savedChats]));
    toast({ title: "تم الحفظ", description: "تمت أرشفة المحادثة في السجل العصبي." });
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#080911] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-to-b from-blue-600/10 via-transparent to-transparent pointer-events-none opacity-50"></div>

      {/* Futuristic Header */}
      <div className="px-6 py-4 flex items-center justify-between z-40 glass-panel border-none border-b border-white/5 rounded-b-[2.5rem]">
        <div className="flex gap-2">
          <Link href="/settings" className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center hover:bg-white/10 transition-all border-none">
            <Settings className="w-5 h-5 text-gray-400" />
          </Link>
          <Link href="/history" className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center hover:bg-blue-500/20 transition-all border-none group">
            <HistoryIcon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
          </Link>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,1)]"></div>
            <h2 className="text-xl font-black tracking-widest text-glow-blue text-white uppercase">Aymen V3</h2>
          </div>
          <span className="text-[8px] text-blue-400 font-black tracking-[0.4em] mt-0.5">ULTRA NEURAL LINK</span>
        </div>

        <div className="flex gap-2">
          <button onClick={handleSaveChat} className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center hover:bg-emerald-500/20 transition-all border-none group">
            <Save className="w-5 h-5 text-gray-400 group-hover:text-emerald-400" />
          </button>
          <button onClick={() => setMessages([])} className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center hover:bg-red-500/20 transition-all border-none group">
            <Trash2 className="w-5 h-5 text-gray-400 group-hover:text-red-400" />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <ScrollArea ref={scrollRef} className="flex-1 px-6 py-4 relative z-10">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-10 animate-in fade-in zoom-in duration-1000">
            <div className="relative group cursor-pointer" onClick={() => handleSend("ماذا يمكنك أن تفعل يا أيمن؟")}>
              <AymenBrain className="scale-125 group-hover:scale-150 transition-all duration-700" />
              <div className="absolute inset-0 bg-blue-500/5 blur-[100px] rounded-full group-hover:bg-blue-500/15 transition-colors"></div>
            </div>
            <div className="space-y-4">
              <h3 className="text-4xl font-black text-white leading-tight tracking-tighter">
                مرحباً بك في <br/> <span className="text-glow-blue bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">العصر الذهبي للذكاء</span>
              </h3>
              <p className="text-xs text-gray-500 px-14 leading-relaxed font-bold tracking-wide uppercase">
                بوابتك نحو التفوق الفائق. ابدأ المحادثة أو استكشف الأدوات العصبية بالأسفل.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-8 pb-12">
            {messages.map((m, i) => (
              <div key={i} className={`flex w-full ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-6 duration-700`}>
                <div className={`max-w-[90%] p-6 rounded-[2.5rem] flex flex-col gap-3 shadow-2xl relative group ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white rounded-tr-none border border-white/10' 
                    : 'bg-white/[0.03] backdrop-blur-3xl text-white rounded-tl-none border border-white/5'
                }`}>
                   <div className="flex items-center gap-2 mb-1 opacity-40">
                    {m.role === 'ai' ? <Cpu className="w-3 h-3 text-blue-400" /> : <LayoutGrid className="w-3 h-3 text-white" />}
                    <span className="text-[7px] font-black uppercase tracking-[0.3em]">
                      {m.role === 'user' ? 'NEURAL REQUEST' : 'QUANTUM RESPONSE'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-right whitespace-pre-wrap font-bold selection:bg-blue-400/30">{m.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex w-full justify-start animate-in fade-in">
                <div className="max-w-[80%] p-6 rounded-[2.5rem] bg-white/[0.02] text-white rounded-tl-none flex items-center gap-3 border border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0s]"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                  <span className="text-[10px] font-black text-blue-400/80 uppercase tracking-widest">Processing Data Nodes...</span>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Neural Interface HUB Overlay */}
      {showNeuralHub && (
        <div className="fixed inset-x-0 bottom-0 z-50 animate-in slide-in-from-bottom-full duration-700">
           <div className="absolute inset-0 bg-[#080911]/90 backdrop-blur-3xl"></div>
           <div className="relative p-8 pb-32 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-white tracking-tighter">مركز الأدوات العصبية</h3>
                <button onClick={() => setShowNeuralHub(false)} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-10">
                {TOOL_CATEGORIES.map((cat, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.5em] px-2">{cat.name}</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {cat.tools.map((tool) => (
                        <button 
                          key={tool.id}
                          onClick={() => {
                            let prefix = "";
                            if (tool.id === 'translate') prefix = "ترجم لي هذا النص بدقة: ";
                            if (tool.id === 'summarize') prefix = "لخص لي المعلومات التالية باحترافية: ";
                            if (tool.id === 'code') prefix = "ساعدني في كتابة كود لـ: ";
                            if (tool.id === 'seo') prefix = "حلل لي هذا النص لتحسين الـ SEO: ";
                            if (tool.id === 'email') prefix = "اكتب لي إيميلاً رسمياً حول: ";
                            setInput(prefix);
                            setShowNeuralHub(false);
                          }}
                          className="group glass-panel p-5 rounded-[2rem] border-white/5 hover:bg-white/10 transition-all flex items-center gap-5 text-right active:scale-95"
                        >
                          <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center transition-transform group-hover:scale-110`}>
                            <tool.icon className={`w-7 h-7 ${tool.color}`} />
                          </div>
                          <div className="flex-1">
                            <h5 className="text-sm font-black text-white">{tool.label}</h5>
                            <p className="text-[10px] text-gray-500 font-bold mt-1 uppercase tracking-wider">{tool.desc}</p>
                          </div>
                          <ChevronLeft className="w-5 h-5 text-gray-700 group-hover:text-blue-500 transition-colors" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>
      )}

      {/* Main Controls */}
      <div className="p-8 pt-2 space-y-6 bg-gradient-to-t from-[#080911] via-[#080911] to-transparent z-30">
        <div className="relative flex items-center gap-4">
          <button 
            onClick={() => setShowNeuralHub(true)}
            className="w-16 h-16 rounded-[2rem] glass-panel flex items-center justify-center bg-blue-600/10 border-blue-500/20 hover:bg-blue-600 hover:border-blue-400 transition-all active:scale-90 group"
          >
            <LayoutGrid className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors" />
          </button>

          <div className="flex-1 bg-white/[0.03] backdrop-blur-3xl h-16 rounded-[2.5rem] flex items-center px-6 gap-4 border border-white/5 shadow-2xl focus-within:border-blue-500/50 transition-all group">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="ارسل استفسارك للنواة..."
              className="bg-transparent border-none outline-none flex-1 text-sm text-right text-white placeholder:text-gray-600 font-black tracking-wide"
            />
            <button 
              disabled={isLoading || !input.trim()}
              onClick={() => handleSend()}
              className="text-blue-500 hover:text-blue-400 transition-all disabled:opacity-20 active:scale-90"
            >
              <Send className="w-6 h-6 rotate-45" />
            </button>
          </div>
          
          <button className="w-16 h-16 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-800 shadow-[0_15px_40px_rgba(37,99,235,0.4)] flex items-center justify-center active:scale-90 transition-all group">
            <Mic className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
