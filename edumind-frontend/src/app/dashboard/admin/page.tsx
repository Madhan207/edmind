'use client';

import { useState, useEffect } from 'react';
import api from '../../../lib/axios';
import { motion } from 'framer-motion';
import { 
  Loader2, Users, BookOpen, GraduationCap, Activity, Target, 
  TrendingUp, CalendarCheck, Clock, BrainCircuit, Library, CheckCircle, 
  AlertCircle, Download, Settings, Server
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line
} from 'recharts';
import { StatCard } from '../../../components/ui/StatCard';
import { GlassCard } from '../../../components/ui/GlassCard';
import { GradientButton } from '../../../components/ui/GradientButton';
import { AnimatedCounter } from '../../../components/ui/AnimatedCounter';

interface Metrics {
  totalStudents: number;
  totalFaculty: number;
  totalAssignments: number;
  totalSubmissions: number;
  platformAverage: number;
}

// Mock Data for Charts
const studentGrowthData = [
  { name: 'Jan', students: 120 }, { name: 'Feb', students: 150 },
  { name: 'Mar', students: 180 }, { name: 'Apr', students: 250 },
  { name: 'May', students: 310 }, { name: 'Jun', students: 420 },
];

const assignmentCompletionData = [
  { name: 'Week 1', completed: 85, pending: 15 },
  { name: 'Week 2', completed: 78, pending: 22 },
  { name: 'Week 3', completed: 92, pending: 8 },
  { name: 'Week 4', completed: 88, pending: 12 },
];

const recentActivities = [
  { id: 1, type: 'faculty', message: 'Dr. Smith uploaded assignment "Data Structures"', time: '2 hours ago' },
  { id: 2, type: 'student', message: 'John Doe submitted "Python Basics"', time: '3 hours ago' },
  { id: 3, type: 'ai', message: 'Gemini evaluated 45 submissions instantly', time: '5 hours ago' },
  { id: 4, type: 'result', message: 'Final results published for Computer Networks', time: '1 day ago' },
  { id: 5, type: 'system', message: 'System maintenance completed', time: '2 days ago' },
];

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      const res = await api.get('/analytics/platform');
      setMetrics(res.data);
    } catch (error) {
      console.error(error);
      // Fallback if endpoint fails
      setMetrics({
        totalStudents: 420,
        totalFaculty: 35,
        totalAssignments: 128,
        totalSubmissions: 3450,
        platformAverage: 82
      });
    } finally {
      setLoading(false);
    }
  };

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

  if (loading || !metrics) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold tracking-tight text-slate-900 dark:text-white">Admin <span className="text-gradient">Overview</span></h1>
          <p className="text-slate-500 mt-1 text-sm font-medium">Platform-wide statistics and system management</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Download className="h-4 w-4" />
            Export Report
          </button>
          <GradientButton icon={<Settings className="h-4 w-4" />}>
            System Settings
          </GradientButton>
        </div>
      </motion.div>

      {/* KPI Stats Grid */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <motion.div variants={item}>
          <StatCard 
            title="Total Students" 
            value={<AnimatedCounter value={metrics.totalStudents} />} 
            icon={<Users className="h-6 w-6" />} 
            color="primary"
            trend={{ value: 12, isPositive: true }}
          />
        </motion.div>

        <motion.div variants={item}>
          <StatCard 
            title="Active Faculty" 
            value={<AnimatedCounter value={metrics.totalFaculty} />} 
            icon={<GraduationCap className="h-6 w-6" />} 
            color="secondary"
            trend={{ value: 3, isPositive: true }}
          />
        </motion.div>

        <motion.div variants={item}>
          <StatCard 
            title="Platform Avg. Score" 
            value={<AnimatedCounter value={metrics.platformAverage} suffix="%" />} 
            icon={<Target className="h-6 w-6" />} 
            color="success"
            trend={{ value: 0, isPositive: true }} // steady
          />
        </motion.div>

        <motion.div variants={item}>
          <StatCard 
            title="AI Evaluations" 
            value={<AnimatedCounter value={metrics.totalSubmissions} />} 
            icon={<BrainCircuit className="h-6 w-6" />} 
            color="accent"
            trend={{ value: 45, isPositive: true }}
          />
        </motion.div>
      </motion.div>

      {/* Main Content Grid */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Growth Chart */}
        <motion.div variants={item} className="lg:col-span-2">
          <GlassCard className="h-full p-6" hoverEffect>
            <div className="mb-6 flex justify-between items-center">
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Student Enrollment Growth
              </h3>
              <select className="text-sm border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900 px-3 py-1.5 outline-none font-medium text-slate-700 dark:text-slate-300">
                <option>This Year</option>
                <option>Last Year</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={studentGrowthData}>
                  <defs>
                    <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-200 dark:text-slate-800" opacity={0.5} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} className="text-slate-500" dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} className="text-slate-500" dx={-10} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(15, 23, 42, 0.9)', color: '#fff', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    cursor={{ stroke: '#4F46E5', strokeWidth: 1, strokeDasharray: '4 4' }}
                  />
                  <Area type="monotone" dataKey="students" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={item}>
          <GlassCard className="h-full p-6 flex flex-col" hoverEffect>
            <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Activity className="h-5 w-5 text-secondary" />
              Recent Activities
            </h3>
            <div className="flex-1 overflow-y-auto pr-2 space-y-6">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="relative flex gap-4 group">
                  <div className="absolute left-[11px] top-6 bottom-[-24px] w-[2px] bg-slate-100 dark:bg-slate-800 group-last:hidden"></div>
                  <div className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[3px] border-white dark:border-slate-900 shadow-sm ${
                    activity.type === 'faculty' ? 'bg-orange-500' :
                    activity.type === 'student' ? 'bg-blue-500' :
                    activity.type === 'ai' ? 'bg-purple-500' :
                    activity.type === 'result' ? 'bg-emerald-500' : 'bg-slate-400'
                  }`}>
                  </div>
                  <div className="flex flex-col flex-1 pb-1">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">{activity.message}</p>
                    <span className="text-xs font-semibold text-slate-400 mt-1">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Sub-Charts */}
        <motion.div variants={item}>
          <GlassCard className="p-6 h-full" hoverEffect>
            <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-4">Assignment Completion</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={assignmentCompletionData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-200 dark:text-slate-800" opacity={0.5} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} className="text-slate-500" dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} className="text-slate-500" />
                  <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: 'rgba(15, 23, 42, 0.9)', color: '#fff' }} />
                  <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                  <Bar dataKey="pending" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={item} className="lg:col-span-2 grid grid-cols-2 gap-6">
          <StatCard 
            title="System Health" 
            value="Optimal" 
            icon={<Server className="h-6 w-6" />} 
            color="success"
            trend={{ value: 99.9, isPositive: true }}
          />
          
          <StatCard 
            title="AI Usage (Tokens)" 
            value="12.5k" 
            icon={<BrainCircuit className="h-6 w-6" />} 
            color="accent"
            trend={{ value: 25, isPositive: true }}
          />

          <StatCard 
            title="Overall Attendance" 
            value="94.2%" 
            icon={<CalendarCheck className="h-6 w-6" />} 
            color="primary"
            trend={{ value: 1.2, isPositive: true }}
          />

          <StatCard 
            title="Action Required" 
            value="7" 
            icon={<AlertCircle className="h-6 w-6" />} 
            color="danger"
          />
        </motion.div>

      </motion.div>
    </div>
  );
}
