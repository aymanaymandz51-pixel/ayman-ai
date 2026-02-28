
"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Mic, Send, Settings, Bot, Sparkles, FileText, Languages, BarChart3, Trash2, Zap, Save, History as HistoryIcon, ChevronLeft } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { AymenBrain } from '@/components/AymenBrain';
import { aiChatAssistant } from '@/ai/flows/ai-chat-assistant-flow';
import { aiContentGenerator } from '@/ai/flows/ai-content-generator-flow';
import { aiSummarizer } from '@/ai/flows/ai-summarizer';
import { aiTranslator } from '@/ai/flows/ai-translator-flow';
import { toast } from '@/hooks/use-toast';

const QUICK_ACTIONS = [
  { id: 'content', label: 'كتابة محتوى', icon: FileText, color: 'text-blue-400', prompt: 'اكتب لي محتوى إبداعي عن ' },
  { id: 'data', label: 'تحليل بيانات', icon: BarChart3, color: 'text-purple-400', prompt: 'قم بتحليل هذه المعلومات: ' },
  { id: 'summarize', label: 'تلخيص سريع', icon: Zap, color: 'text-yellow-400', prompt: 'لخص لي هذا نص باختصار: ' },
  { id: 'translate', label: 'ترجمة فورية', icon: Languages, color: 'text-emerald-400', prompt: 'ترجم النص التالي للعربية: ' },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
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

    try {
      let result;
      if (actionId === 'content' || textToSend.startsWith('اكتب لي محتوى')) {
        const res = await aiContentGenerator({ prompt: textToSend });
        result = res.generatedContent;
      } else if (actionId === 'summarize' || textToSend.startsWith('لخص لي')) {
        const res = await aiSummarizer({ text: textToSend });
        result = res.summary;
      } else if (actionId === 'translate' || textToSend.startsWith('ترجم')) {
        const res = await aiTranslator({ text: textToSend, targetLanguage: 'Arabic' });
        result = res.translatedText;
      } else {
        const res = await aiChatAssistant({ query: textToSend });
        result = res.response;
      }
      
      setMessages([...newMessages, { role: 'ai', content: result }]);
    } catch (error) {
      console.error(error);
      setMessages([...newMessages, { role: 'ai', content: "عذراً، حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveChat = () => {
    if (messages.length === 0) {
      toast({
        variant: "destructive",
        title: "خطأ",
        description: "لا توجد محادثة لحفظها.",
      });
      return;
    }
    
    const savedChats = JSON.parse(localStorage.getItem('aymen_saved_chats') || '[]');
    const newChat = {
      id: Date.now(),
      date: new Date().toLocaleString('ar-EG'),
      preview: messages[0].content.substring(0, 40) + "...",
      messages: messages
    };
    
    localStorage.setItem('aymen_saved_chats', JSON.stringify([newChat, ...savedChats]));
    
    toast({
      title: "تم الحفظ بنجاح",
      description: "يمكنك العودة للمحادثة من صفحة السجل.",
    });
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#0A0B14] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none"></div>

      {/* Header */}
      <div className="p-6 flex items-center justify-between z-20 glass-panel border-none border-b border-white/5 rounded-b-[2.5rem]">
        <div className="flex gap-2">
           <Link href="/settings">
            <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center border-none hover:bg-white/10 transition-colors">
              <Settings className="w-5 h-5 text-gray-400" />
            </div>
          </Link>
          <Link href="/history">
            <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center border-none hover:bg-blue-500/10 transition-colors group">
              <HistoryIcon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
            </div>
          </Link>
        </div>

        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold tracking-tight text-glow-blue leading-none">أيمن AI</h2>
          <span className="text-[10px] text-blue-400 font-medium mt-1">الذكاء الفائق نشط</span>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={handleSaveChat}
            className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center border-none hover:bg-emerald-500/10 transition-colors group"
            title="حفظ"
          >
            <Save className="w-5 h-5 text-gray-400 group-hover:text-emerald-400 transition-colors" />
          </button>
          <button 
            onClick={clearChat}
            className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center border-none hover:bg-red-500/10 transition-colors group"
            title="مسح"
          >
            <Trash2 className="w-5 h-5 text-gray-400 group-hover:text-red-400 transition-colors" />
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <ScrollArea ref={scrollRef} className="flex-1 p-6 relative">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-6 animate-in fade-in zoom-in duration-500">
            <div className="relative">
              <AymenBrain className="scale-75" />
              <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full"></div>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">
                أهلاً بك، كيف أخدمك؟
              </h3>
              <p className="text-sm text-gray-400 px-12 leading-relaxed">
                استخدم الأدوات السريعة بالأسفل أو ابدأ محادثة جديدة معي الآن.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-6">
            {messages.map((m, i) => (
              <div key={i} className={`flex w-full ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
                <div className={`max-w-[85%] p-4 rounded-3xl flex flex-col gap-2 ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-tr-none shadow-lg shadow-blue-500/10' 
                    : 'bg-white/5 backdrop-blur-md text-white rounded-tl-none border border-white/5'
                }`}>
                  <div className="flex items-center gap-2">
                    {m.role === 'ai' && <Sparkles className="w-3 h-3 text-blue-400" />}
                    <span className="text-[9px] font-bold uppercase tracking-widest opacity-50">
                      {m.role === 'user' ? 'أنت' : 'AYMEN AI'}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-right whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex w-full justify-start animate-in fade-in">
                <div className="max-w-[85%] p-5 rounded-3xl bg-white/5 text-white rounded-tl-none flex gap-1.5">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Bottom Interface */}
      <div className="p-6 pt-2 space-y-4 bg-gradient-to-t from-[#0A0B14] via-[#0A0B14] to-transparent z-10">
        {/* Quick Action Grid */}
        {messages.length === 0 && (
          <div className="grid grid-cols-2 gap-3 pb-2 animate-in slide-in-from-bottom-4 duration-700">
            {QUICK_ACTIONS.map((action) => (
              <button 
                key={action.id}
                onClick={() => setInput(action.prompt)}
                className="bg-white/5 hover:bg-white/10 h-16 rounded-2xl flex items-center justify-between px-4 transition-all active:scale-95 group border border-white/5"
              >
                <div className={`p-2 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors`}>
                  <action.icon className={`w-4 h-4 ${action.color}`} />
                </div>
                <span className="text-xs font-bold text-right flex-1 mr-3 text-gray-300">{action.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div className="relative flex items-center gap-3">
          <div className="flex-1 bg-white/5 backdrop-blur-xl h-16 rounded-[2rem] flex items-center px-5 gap-3 border border-white/10 group focus-within:border-blue-500/30 transition-all">
            <button 
              disabled={isLoading}
              onClick={() => handleSend()}
              className="text-gray-400 hover:text-blue-400 transition-colors disabled:opacity-30 active:scale-90"
            >
              <Send className="w-5 h-5 rotate-45" />
            </button>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="بماذا يمكنني مساعدتك اليوم؟"
              className="bg-transparent border-none outline-none flex-1 text-sm text-right px-2 text-white placeholder:text-gray-600 font-medium"
            />
          </div>
          <button className="w-16 h-16 rounded-[2rem] bg-gradient-to-br from-blue-600 to-blue-800 shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center justify-center active:scale-90 transition-all">
            <Mic className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
