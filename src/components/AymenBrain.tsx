
"use client";

import React from 'react';

export function AymenBrain({ className }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background Glows */}
      <div className="absolute w-40 h-40 bg-neon-blue/20 blur-[60px] animate-glow-pulse"></div>
      <div className="absolute w-32 h-32 bg-neon-purple/20 blur-[50px] animate-glow-pulse delay-1000"></div>
      
      {/* Brain SVG */}
      <svg 
        width="200" 
        height="200" 
        viewBox="0 0 200 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="animate-float relative z-10"
      >
        <defs>
          <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6699FF" />
            <stop offset="100%" stopColor="#5C3DF5" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Simplified Brain Paths with glowing strokes */}
        <path 
          d="M100 40C66.8629 40 40 66.8629 40 100C40 133.137 66.8629 160 100 160C133.137 160 160 133.137 160 100C160 66.8629 133.137 40 100 40Z" 
          stroke="url(#brainGradient)" 
          strokeWidth="1" 
          strokeDasharray="4 4" 
          filter="url(#glow)"
        />
        
        {/* Internal nodes/connections */}
        <circle cx="100" cy="100" r="40" stroke="#6699FF" strokeWidth="0.5" strokeOpacity="0.5" />
        <circle cx="100" cy="100" r="20" stroke="#5C3DF5" strokeWidth="0.5" strokeOpacity="0.5" />
        
        {/* Connections and circuit lines */}
        <line x1="100" y1="40" x2="100" y2="160" stroke="url(#brainGradient)" strokeWidth="0.5" strokeOpacity="0.3" />
        <line x1="40" y1="100" x2="160" y2="100" stroke="url(#brainGradient)" strokeWidth="0.5" strokeOpacity="0.3" />
        
        {/* Animated pulses */}
        <circle cx="100" cy="40" r="3" fill="#6699FF">
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="160" cy="100" r="3" fill="#5C3DF5">
          <animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="100" cy="160" r="3" fill="#6699FF">
          <animate attributeName="opacity" values="0;1;0" dur="2s" begin="1s" repeatCount="indefinite" />
        </circle>
        <circle cx="40" cy="100" r="3" fill="#5C3DF5">
          <animate attributeName="opacity" values="0;1;0" dur="2s" begin="1.5s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}
