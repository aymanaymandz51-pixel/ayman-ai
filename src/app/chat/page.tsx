
"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Mic, Send, Settings, Bot, Sparkles, FileText, Languages, BarChart3, Trash2, Zap, Save, History as HistoryIcon, ChevronLeft, Plus, Cpu, Globe, Code } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { AymenBrain } from '@/components/AymenBrain';
import { aiChatAssistant } from '@/ai/flows/ai-chat-assistant-flow';
import { aiContentGenerator } from '@/ai/flows/ai-content-generator-flow';
import { aiSummarizer } from '@/ai/flows/ai-summarizer';
import { aiTranslator } from '@/ai/flows/ai-translator-flow';
import { toast } from '@/hooks/use-toast';

const PRO_TOOLS = [
  { id: 'content', label: 'صياغة محتوى', icon: FileText, color: 'text-blue-400', desc: 'مقالات، منشورات، تقارير' },
  { id: 'summarize', label: 'تلخيص ذكي', icon: Zap, color: 'text-yellow-400', desc: 'استخراج الأفكار الرئيسية' },
  { id: 'translate', label: 'مترجم احترافي', icon: Globe, color: 'text-emerald-400', desc: 'أكثر من 50 لغة بدقة' },
  { id: 'code', label: 'مساعد الأكواد', icon: Code, color: 'text-purple-400', desc: 'كتابة وتصحيح البرمجيات' },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showTools, setShowTools] = useState(false);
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
    if (showTools) setShowTools(false);

    try {
      let result;
      // Heuristic routing based on intent or explicitly from tools
      if (actionId === 'content' || textToSend.toLowerCase().includes('اكتب') || textToSend.toLowerCase().includes('صغ')) {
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
      setMessages([...newMessages, { role: 'ai', content: "عذراً، المحرك العصبي واجه مشكلة. يرجى إعادة المحاولة." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveChat = () => {
    if (messages.length === 0) {
      toast({
        variant: "destructive",
        title: "خطأ",
        description: "لا توجد بيانات لحفظها في السجل.",
      });
      return;
    }
    
    const savedChats = JSON.parse(localStorage.getItem('aymen_saved_chats') || '[]');
    const newChat = {
      id: Date.now(),
      date: new Date().toLocaleString('ar-EG'),
      preview: messages[messages.length - 1].content.substring(0, 50) + "...",
      messages: messages
    };
    
    localStorage.setItem('aymen_saved_chats', JSON.stringify([newChat, ...savedChats]));
    
    toast({
      title: "تم الحفظ بنجاح",
      description: "المحادثة متاحة الآن في السجل التاريخي.",
    });
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#07080E] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-600/10 to-transparent pointer-events-none"></div>

      {/* Header */}
      <div className="px-6 py-5 flex items-center justify-between z-30 glass-panel border-none border-b border-white/5 rounded-b-[2rem]">
        <div className="flex gap-2.5">
          <Link href="/settings" className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center hover:bg-white/10 transition-all border-none">
            <Settings className="w-5 h-5 text-gray-400" />
          </Link>
          <Link href="/history" className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center hover:bg-blue-500/20 transition-all border-none group">
            <HistoryIcon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
          </Link>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <h2 className="text-lg font-black tracking-tight text-glow-blue text-white uppercase">Aymen AI</h2>
          </div>
          <span className="text-[9px] text-blue-500/80 font-black tracking-widest mt-0.5">NEURAL ENGINE ACTIVE</span>
        </div>

        <div className="flex gap-2.5">
          <button 
            onClick={handleSaveChat}
            className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center hover:bg-emerald-500/20 transition-all border-none group"
          >
            <Save className="w-5 h-5 text-gray-400 group-hover:text-emerald-400" />
          </button>
          <button 
            onClick={() => setMessages([])}
            className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center hover:bg-red-500/20 transition-all border-none group"
          >
            <Trash2 className="w-5 h-5 text-gray-400 group-hover:text-red-400" />
          </button>
        </div>
      </div>

      {/* Chat Space */}
      <ScrollArea ref={scrollRef} className="flex-1 px-6 py-4 relative z-10">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[55vh] text-center space-y-8 animate-in fade-in zoom-in duration-1000">
            <div className="relative group cursor-pointer" onClick={() => handleSend("أهلاً أيمن، أخبرني ماذا يمكنك أن تفعل؟")}>
              <AymenBrain className="scale-110 group-hover:scale-125 transition-transform duration-500" />
              <div className="absolute inset-0 bg-blue-500/5 blur-[80px] rounded-full group-hover:bg-blue-500/10 transition-colors"></div>
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-black text-white leading-tight">
                مرحباً بك في <br/> <span className="text-glow-blue text-blue-400">عالم الذكاء المطلق</span>
              </h3>
              <p className="text-xs text-gray-500 px-12 leading-relaxed font-medium">
                أنا مساعدك العصبي المتطور. اختر أداة من الأسفل أو ابدأ بسؤالي عن أي شيء يدور في ذهنك.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-10">
            {messages.map((m, i) => (
              <div key={i} className={`flex w-full ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4 duration-500`}>
                <div className={`max-w-[88%] p-5 rounded-[2rem] flex flex-col gap-2.5 shadow-2xl ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-tr-none border border-white/10' 
                    : 'bg-white/[0.04] backdrop-blur-xl text-white rounded-tl-none border border-white/5'
                }`}>
                  <div className="flex items-center gap-2 mb-1">
                    {m.role === 'ai' ? (
                      <div className="p-1 rounded-lg bg-blue-500/20">
                        <Cpu className="w-3 h-3 text-blue-400" />
                      </div>
                    ) : (
                      <div className="p-1 rounded-lg bg-white/10">
                        <Plus className="w-3 h-3 text-white" />
                      </div>
                    )}
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-40">
                      {m.role === 'user' ? 'Accessing Entity' : 'Neural Core Response'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-right whitespace-pre-wrap font-medium">{m.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex w-full justify-start animate-in fade-in">
                <div className="max-w-[80%] p-6 rounded-[2rem] bg-white/[0.03] text-white rounded-tl-none flex items-center gap-2 border border-white/5 shadow-2xl">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                  <span className="text-[10px] font-black text-blue-400/60 uppercase tracking-widest ml-2">Analysing Nodes...</span>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Interface Controls */}
      <div className="p-6 pt-2 space-y-5 bg-gradient-to-t from-[#07080E] via-[#07080E] to-transparent z-20">
        
        {/* Pro Tools Overlay */}
        {showTools && (
          <div className="grid grid-cols-2 gap-3 animate-in slide-in-from-bottom-10 duration-500">
            {PRO_TOOLS.map((tool) => (
              <button 
                key={tool.id}
                onClick={() => {
                  setInput(tool.id === 'translate' ? 'ترجم لي هذا النص: ' : tool.id === 'summarize' ? 'لخص لي هذا النص باحترافية: ' : tool.id === 'content' ? 'اكتب لي مقالاً إبداعياً عن ' : 'ساعدني في كتابة كود لـ ');
                  setShowTools(false);
                }}
                className="bg-white/[0.03] hover:bg-white/[0.08] p-4 rounded-3xl flex flex-col items-end gap-2 transition-all active:scale-95 border border-white/5 text-right group"
              >
                <div className={`p-2.5 rounded-2xl bg-white/5 group-hover:scale-110 transition-transform`}>
                  <tool.icon className={`w-5 h-5 ${tool.color}`} />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white">{tool.label}</h4>
                  <p className="text-[9px] text-gray-500 mt-0.5">{tool.desc}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Neural Input Bar */}
        <div className="relative flex items-center gap-3">
          <button 
            onClick={() => setShowTools(!showTools)}
            className={`w-16 h-16 rounded-[2rem] flex items-center justify-center transition-all active:scale-90 border border-white/10 ${showTools ? 'bg-blue-600 rotate-45' : 'bg-white/5 hover:bg-white/10'}`}
          >
            <Plus className={`w-6 h-6 transition-colors ${showTools ? 'text-white' : 'text-blue-400'}`} />
          </button>

          <div className="flex-1 bg-white/[0.04] backdrop-blur-3xl h-16 rounded-[2.5rem] flex items-center px-6 gap-4 border border-white/10 shadow-2xl focus-within:border-blue-500/50 transition-all group">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="تحدث مع النواة العصبية..."
              className="bg-transparent border-none outline-none flex-1 text-sm text-right text-white placeholder:text-gray-600 font-bold"
            />
            <button 
              disabled={isLoading || !input.trim()}
              onClick={() => handleSend()}
              className="text-blue-500 hover:text-blue-400 transition-all disabled:opacity-20 active:scale-90"
            >
              <Send className="w-6 h-6 rotate-45" />
            </button>
          </div>
          
          <button className="w-16 h-16 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-800 shadow-[0_10px_30px_rgba(37,99,235,0.3)] flex items-center justify-center active:scale-90 transition-all group">
            <Mic className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
