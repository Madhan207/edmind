'use client';

import { useAuth } from '../../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '../../../lib/axios';
import { motion } from 'framer-motion';
import { 
  MessageSquare, BookOpen, Briefcase, TrendingUp, Calendar, 
  Clock, BrainCircuit, Target, FileSpreadsheet, Award, ChevronRight, Code2
} from 'lucide-react';
import { StatCard } from '../../../components/ui/StatCard';
import { GlassCard } from '../../../components/ui/GlassCard';
import { AnimatedCounter } from '../../../components/ui/AnimatedCounter';

export default function StudentDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [stats, setStats] = useState({ cgpa: user?.cgpa || 0, attendance: user?.attendance || 0 });

  useEffect(() => {
    if (!loading && (!user || user.role !== 'student')) {
      router.push('/login');
    } else if (user) {
      api.get('/auth/profile').then(res => {
        setStats({ cgpa: res.data.cgpa || 0, attendance: res.data.attendance || 0 });
      }).catch(err => console.error('Failed to fetch latest stats', err));
    }
  }, [user, loading, router]);

  if (loading || !user) return <div className="p-8 text-center">Loading...</div>;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8 pb-12">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-heading font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome back, <span className="text-gradient">{user.name}</span>!
          </h1>
          <p className="text-slate-500 mt-1 text-sm">Your AI-powered academic progress overview for today.</p>
        </div>
        <div className="flex items-center gap-2 bg-success/10 text-success px-4 py-2 rounded-full font-medium text-sm border border-success/20">
          <TrendingUp className="h-4 w-4" />
          <span>Top 10% in Semester 4</span>
        </div>
      </motion.div>

      {/* Hero Banner */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative w-full h-48 sm:h-64 rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-white/5"
      >
        <img 
          src="/student-dashboard-banner.png" 
          alt="Student Dashboard Welcome" 
          className="absolute inset-0 w-full h-full object-cover transition-transform hover:scale-105 duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-transparent flex items-center p-8 sm:p-12">
          <div className="text-white max-w-md space-y-4">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white drop-shadow-md">Unlock Your Potential</h2>
            <p className="text-slate-200 text-sm sm:text-base font-medium">Leverage our Gemini AI engines to master new skills, get instant feedback, and ace your exams.</p>
          </div>
        </div>
      </motion.div>
      
      {/* Quick Stats */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={item}>
          <StatCard 
            title="Current CGPA" 
            value={<AnimatedCounter value={stats.cgpa} suffix=" / 10" />} 
            icon={<Award className="h-6 w-6" />} 
            color="primary"
          />
        </motion.div>
        
        <motion.div variants={item}>
          <StatCard 
            title="Attendance" 
            value={<AnimatedCounter value={stats.attendance} suffix="%" />} 
            icon={<Calendar className="h-6 w-6" />} 
            color="success"
          />
        </motion.div>

        <motion.div variants={item}>
          <StatCard 
            title="Assignments Due" 
            value={<AnimatedCounter value={3} />} 
            icon={<BookOpen className="h-6 w-6" />} 
            color="secondary"
          />
        </motion.div>

        <motion.div variants={item}>
          <StatCard 
            title="AI Readiness" 
            value="High" 
            icon={<Target className="h-6 w-6" />} 
            color="warning"
            trend={{ value: 15, isPositive: true }}
          />
        </motion.div>
      </motion.div>

      {/* Main Apps Grid */}
      <div className="pt-4">
        <h2 className="text-xl font-heading font-bold mb-6 text-slate-900 dark:text-white">Academic Modules</h2>
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          
          <motion.div variants={item}>
            <Link href="/dashboard/student/ai-teacher" className="block h-full">
              <GlassCard hoverEffect className="h-full p-6 group cursor-pointer border-indigo-500/20 hover:border-indigo-500/50">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <BrainCircuit className="h-7 w-7" />
                </div>
                <h3 className="font-heading font-semibold mb-2 text-xl text-slate-900 dark:text-white flex items-center justify-between">
                  AI Tutor
                  <ChevronRight className="h-5 w-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-indigo-500" />
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Got a doubt? Ask your personalized AI tutor anything from complex code to theoretical concepts.</p>
              </GlassCard>
            </Link>
          </motion.div>

          <motion.div variants={item}>
            <Link href="/dashboard/student/coding" className="block h-full">
              <GlassCard hoverEffect className="h-full p-6 group cursor-pointer border-emerald-500/20 hover:border-emerald-500/50">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Code2 className="h-7 w-7" />
                </div>
                <h3 className="font-heading font-semibold mb-2 text-xl text-slate-900 dark:text-white flex items-center justify-between">
                  Coding Compiler
                  <ChevronRight className="h-5 w-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-emerald-500" />
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Write, compile, and run code in 7+ programming languages in a real-time, isolated environment.</p>
              </GlassCard>
            </Link>
          </motion.div>
          
          <motion.div variants={item}>
            <Link href="/dashboard/student/assignments" className="block h-full">
              <GlassCard hoverEffect className="h-full p-6 group cursor-pointer border-blue-500/20 hover:border-blue-500/50">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                  <FileSpreadsheet className="h-7 w-7" />
                </div>
                <h3 className="font-heading font-semibold mb-2 text-xl text-slate-900 dark:text-white flex items-center justify-between">
                  Assignments
                  <ChevronRight className="h-5 w-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-blue-500" />
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">View pending tasks and submit your work for instant, smart AI evaluation and faculty feedback.</p>
              </GlassCard>
            </Link>
          </motion.div>
          
          <motion.div variants={item}>
            <Link href="/dashboard/student/career" className="block h-full">
              <GlassCard hoverEffect className="h-full p-6 group cursor-pointer border-violet-500/20 hover:border-violet-500/50">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 dark:text-violet-400 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Briefcase className="h-7 w-7" />
                </div>
                <h3 className="font-heading font-semibold mb-2 text-xl text-slate-900 dark:text-white flex items-center justify-between">
                  Career Mentor
                  <ChevronRight className="h-5 w-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-violet-500" />
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Prepare for placements with AI mock interviews, resume reviews, and personalized learning roadmaps.</p>
              </GlassCard>
            </Link>
          </motion.div>
          
          {/* Decorative Spacer / Up-sell */}
          <motion.div variants={item} className="md:col-span-2 lg:col-span-2">
             <GlassCard className="h-full p-8 bg-gradient-to-br from-indigo-500 to-purple-600 border-none flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden relative">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
               <div className="relative z-10 text-white">
                 <h3 className="font-heading font-bold text-2xl mb-2">Want to improve your CGPA?</h3>
                 <p className="text-indigo-100 max-w-md">Our AI analysis suggests that practicing 2 more coding questions a day will boost your placement readiness by 40%.</p>
               </div>
               <Link href="/dashboard/student/planner" className="relative z-10 shrink-0 bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-xl">
                 Open Study Planner
               </Link>
             </GlassCard>
          </motion.div>
          
        </motion.div>
      </div>
    </div>
  );
}
