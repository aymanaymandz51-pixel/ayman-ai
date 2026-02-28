
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Mic, Send, Settings, User, Bot, Sparkles, LayoutGrid, FileText, Languages, BarChart3 } from 'lucide-react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { AymenBrain } from '@/components/AymenBrain';
import { aiChatAssistant } from '@/ai/flows/ai-chat-assistant-flow';

const QUICK_ACTIONS = [
  { id: 'content', label: 'كتابة محتوى', icon: FileText, color: 'text-blue-400' },
  { id: 'data', label: 'تحليل بيانات', icon: BarChart3, color: 'text-purple-400' },
  { id: 'summarize', label: 'تلخيص النصوص', icon: LayoutGrid, color: 'text-cyan-400' },
  { id: 'translate', label: 'ترجمة احترافية', icon: Languages, color: 'text-indigo-400' },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (content: string = input) => {
    if (!content.trim() || isLoading) return;
    
    const newMessages = [...messages, { role: 'user', content } as const];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const result = await aiChatAssistant({ query: content });
      setMessages([...newMessages, { role: 'ai', content: result.response }]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full w-full bg-neon-dark/40 relative">
      {/* Header */}
      <div className="p-6 flex items-center justify-between z-20 glass-panel border-none border-b border-white/5 rounded-b-3xl">
        <Link href="/settings">
          <Settings className="w-5 h-5 text-muted-foreground hover:text-white transition-colors" />
        </Link>
        <h2 className="text-xl font-bold tracking-tight text-glow-blue">Aymen AI</h2>
        <div className="w-8 h-8 rounded-full bg-neon-blue/20 flex items-center justify-center border border-neon-blue/30">
          <Sparkles className="w-4 h-4 text-neon-blue" />
        </div>
      </div>

      {/* Main Chat Area */}
      <ScrollArea className="flex-1 p-6 relative">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full pt-10 text-center space-y-6">
            <AymenBrain />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">مرحباً بك، أنا أيمن</h3>
              <p className="text-sm text-muted-foreground px-12 leading-relaxed">كيف يمكنني مساعدتك اليوم في أعمالك الذكية؟</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex w-full ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl flex gap-3 ${
                  m.role === 'user' 
                    ? 'bg-neon-blue text-white rounded-tr-none neon-blue-glow' 
                    : 'glass-panel text-white rounded-tl-none'
                }`}>
                  {m.role === 'ai' && <Bot className="w-5 h-5 mt-1 shrink-0 text-neon-blue" />}
                  <p className="text-sm leading-relaxed">{m.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex w-full justify-start">
                <div className="max-w-[85%] p-4 rounded-2xl glass-panel text-white rounded-tl-none flex gap-2">
                  <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Bottom Interface */}
      <div className="p-6 space-y-4 bg-gradient-to-t from-neon-dark to-transparent z-10">
        {/* Quick Action Grid */}
        <div className="grid grid-cols-2 gap-3">
          {QUICK_ACTIONS.map((action) => (
            <button 
              key={action.id}
              onClick={() => handleSend(action.label)}
              className="glass-panel hover:bg-white/10 h-14 rounded-2xl flex items-center justify-center gap-3 px-4 transition-all active:scale-95 group"
            >
              <span className="text-xs font-medium text-right flex-1">{action.label}</span>
              <action.icon className={`w-4 h-4 ${action.color} group-hover:scale-110 transition-transform`} />
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="relative flex items-center gap-3">
          <div className="flex-1 glass-panel h-14 rounded-2xl flex items-center px-4 gap-2">
            <button className="text-muted-foreground hover:text-white transition-colors">
              <Send className="w-5 h-5 rotate-45" onClick={() => handleSend()} />
            </button>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اكتب رسالتك هنا..."
              className="bg-transparent border-none outline-none flex-1 text-sm text-right px-2"
            />
          </div>
          <button className="w-14 h-14 rounded-2xl bg-neon-blue neon-blue-glow flex items-center justify-center active:scale-90 transition-all border-none group">
            <Mic className="w-6 h-6 text-white group-hover:animate-pulse" />
          </button>
        </div>
      </div>
    </div>
  );
}
