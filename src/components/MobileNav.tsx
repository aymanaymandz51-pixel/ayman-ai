"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageSquare, FolderRoot, History, Settings, Scale } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MobileNav() {
  const pathname = usePathname();
  
  // Hide nav on login page
  if (pathname === '/') return null;

  const navItems = [
    { icon: MessageSquare, label: 'الدردشة', href: '/chat' },
    { icon: FolderRoot, label: 'القضايا', href: '/cases' },
    { icon: History, label: 'السجل', href: '/history' },
    { icon: Settings, label: 'الإعدادات', href: '/settings' },
  ];

  return (
    <div className="absolute bottom-0 inset-x-0 h-20 bg-[#080911]/80 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-6 z-50">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link 
            key={item.href} 
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-300",
              isActive ? "text-blue-500 scale-110" : "text-gray-500 hover:text-gray-300"
            )}
          >
            <item.icon className={cn("w-5 h-5", isActive && "drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]")} />
            <span className="text-[10px] font-bold">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
