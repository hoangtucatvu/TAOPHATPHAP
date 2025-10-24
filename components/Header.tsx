
import React from 'react';

const LotusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M8.24 16.15s1.28-1.6 2.7-2.15a4.72 4.72 0 0 1 2.12 0c1.42.56 2.7 2.15 2.7 2.15"/>
        <path d="M12 14c-2.22 0-4.22 1.5-5.5 3.52a9.5 9.5 0 0 0 11 0c-1.28-2.02-3.28-3.52-5.5-3.52z"/>
        <path d="M2 16.15s1.28-1.6 2.7-2.15a4.72 4.72 0 0 1 2.12 0c1.42.56 2.7 2.15 2.7 2.15"/>
        <path d="M22 16.15s-1.28-1.6-2.7-2.15a4.72 4.72 0 0 0-2.12 0c-1.42.56-2.7 2.15-2.7 2.15"/>
        <path d="M12 2a2.87 2.87 0 0 1 2.87 2.87c0 1.58-1.28 2.88-2.87 2.88S9.13 6.45 9.13 4.87A2.87 2.87 0 0 1 12 2z"/>
        <path d="M12 10.2a5.4 5.4 0 0 1 5.4 5.4c0 2.98-2.42 5.4-5.4 5.4s-5.4-2.42-5.4-5.4a5.4 5.4 0 0 1 5.4-5.4z"/>
    </svg>
);


export const Header: React.FC = () => (
  <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
    <div className="container mx-auto px-4 py-3 flex items-center gap-3">
        <LotusIcon className="w-8 h-8 text-emerald-700" />
        <div>
            <h1 className="text-xl font-bold text-slate-800">Zen Scribe</h1>
            <p className="text-sm text-slate-500">Người Dẫn Chuyện An Lành</p>
        </div>
    </div>
  </header>
);
