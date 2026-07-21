'use client';

import React, { useState, useEffect } from 'react';
import { Search, Bell, Moon, Sun, ChevronDown, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function TopNavbar() {
  const { user } = useAuth();
  const [isDark, setIsDark] = useState(true); // Default matching the dark theme default usually

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <header className="h-16 border-b border-slate-200 dark:border-white/10 bg-white/50 dark:bg-[#0F172A]/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20">
      
      {/* Left side: Search & Date */}
      <div className="flex items-center gap-8 flex-1">
        <div className="hidden md:flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium w-48">
          {mounted ? today : ''}
        </div>
        
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Global search (Cmd+K)" 
            className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-white/5 border border-transparent dark:border-white/5 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-[#1E293B] transition-all"
          />
        </div>
      </div>

      {/* Right side: Actions & Profile */}
      <div className="flex items-center gap-4">
        {/* AI Status */}
        <div className="hidden sm:flex items-center gap-2 bg-indigo-50 dark:bg-indigo-500/10 text-primary px-3 py-1.5 rounded-full text-xs font-semibold border border-indigo-100 dark:border-indigo-500/20">
          <Sparkles className="h-3 w-3" />
          <span>Gemini AI Active</span>
        </div>

        <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-1"></div>

        <button onClick={toggleTheme} className="p-2 text-slate-500 hover:text-primary hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-colors">
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <button className="p-2 relative text-slate-500 hover:text-primary hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger animate-pulse"></span>
        </button>

        <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-1"></div>

        {/* Profile Dropdown Trigger (Visual only for now) */}
        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="flex flex-col text-right hidden sm:flex">
            <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">{user?.name}</span>
            <span className="text-xs text-slate-500 capitalize">{user?.department || user?.role}</span>
          </div>
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold shadow-md ring-2 ring-transparent group-hover:ring-primary/20 transition-all">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <ChevronDown className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors hidden sm:block" />
        </div>
      </div>

    </header>
  );
}
