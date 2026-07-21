'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '../../../lib/axios';
import { Plus, List, Loader2, Users, Target, Activity, FileSpreadsheet, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { StatCard } from '../../../components/ui/StatCard';
import { GlassCard } from '../../../components/ui/GlassCard';
import { GradientButton } from '../../../components/ui/GradientButton';
import { AnimatedCounter } from '../../../components/ui/AnimatedCounter';
import { LoadingSkeleton, TableRowSkeleton } from '../../../components/ui/LoadingSkeleton';
import { EmptyState } from '../../../components/ui/EmptyState';

interface Assignment {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
}

interface StudentProgress {
  _id: string;
  name: string;
  email: string;
  department: string;
  completedAssignments: number;
  averageScore: number;
}

export default function FacultyDashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'assignments' | 'progress'>('overview');
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [progress, setProgress] = useState<StudentProgress[]>([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [loading, setLoading] = useState(true);
  
  // Assignment form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'assignments') {
        const res = await api.get('/assignments');
        setAssignments(res.data);
      } else {
        const res = await api.get('/analytics/progress');
        setProgress(res.data);
        if (activeTab === 'overview') {
          // fetch assignments as well for overview stats
          const resAssignments = await api.get('/assignments');
          setAssignments(resAssignments.data);
          
          try {
            const resSubmissions = await api.get('/assignments/faculty-submissions');
            const pending = resSubmissions.data.filter((s: any) => s.status === 'Pending Review').length;
            setPendingCount(pending);
          } catch (subErr) {
            console.error('Error fetching submissions for pending count', subErr);
          }
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !dueDate) return;
    
    setCreating(true);
    try {
      await api.post('/assignments', { title, description, dueDate });
      setTitle('');
      setDescription('');
      setDueDate('');
      fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to create');
    } finally {
      setCreating(false);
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

  return (
    <div className="flex h-full flex-col pb-12">
      
      {/* Tabs */}
      <div className="flex items-center gap-2 mb-8 bg-white dark:bg-slate-900 p-1.5 rounded-2xl w-fit shadow-sm border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-sm transition-all ${
            activeTab === 'overview' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Activity className="h-4 w-4" />
          Overview
        </button>
        <button
          onClick={() => setActiveTab('assignments')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-sm transition-all ${
            activeTab === 'assignments' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <List className="h-4 w-4" />
          Assignments
        </button>
        <button
          onClick={() => setActiveTab('progress')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-sm transition-all ${
            activeTab === 'progress' ? 'bg-primary text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Users className="h-4 w-4" />
          Student Progress
        </button>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex justify-center p-12">
            <Loader2 className="animate-spin text-primary h-8 w-8" />
          </motion.div>
        ) : activeTab === 'overview' ? (
          <motion.div key="overview" variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div variants={item}>
              <StatCard 
                title="Active Assignments" 
                value={<AnimatedCounter value={assignments.length} />} 
                icon={<FileSpreadsheet className="h-6 w-6" />} 
                color="primary"
                trend={{ value: 12, isPositive: true }}
              />
            </motion.div>
            <motion.div variants={item}>
              <Link href="/dashboard/faculty/ai-evaluation" className="block cursor-pointer">
                <StatCard 
                  title="Pending Reviews" 
                  value={<AnimatedCounter value={pendingCount} />} 
                  icon={<Activity className="h-6 w-6" />} 
                  color="warning"
                />
              </Link>
            </motion.div>
            <motion.div variants={item}>
              <StatCard 
                title="Avg. Class AI Score" 
                value={<AnimatedCounter value={progress.length > 0 ? Math.round(progress.reduce((a,b) => a + b.averageScore, 0) / progress.length) : 0} suffix="%" />} 
                icon={<CheckCircle2 className="h-6 w-6" />} 
                color="success"
                trend={{ value: 5, isPositive: true }}
              />
            </motion.div>
          </motion.div>
        ) : activeTab === 'assignments' ? (
          <motion.div key="assignments" variants={container} initial="hidden" animate="show" className="flex flex-col lg:flex-row h-full min-h-[600px] gap-8">
            
            {/* Active Assignments */}
            <motion.div variants={item} className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm shadow-sm overflow-hidden flex flex-col h-[600px]">
              <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-5 bg-white dark:bg-slate-900">
                <h2 className="font-heading font-bold text-lg flex items-center gap-2 text-slate-900 dark:text-white">
                  <List className="h-5 w-5 text-primary" />
                  Active Assignments <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs px-2 py-1 rounded-full">{assignments.length}</span>
                </h2>
              </div>
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {assignments.length === 0 ? (
                  <EmptyState 
                    icon={FileSpreadsheet} 
                    title="No Assignments Yet" 
                    description="You haven't created any assignments for your students yet. Create one to get started." 
                  />
                ) : (
                  assignments.map(a => (
                    <GlassCard key={a._id} className="p-5" hoverEffect>
                      <h3 className="font-heading font-semibold text-lg text-slate-900 dark:text-white">{a.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">{a.description}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="text-xs font-medium text-indigo-600 bg-indigo-50 dark:bg-indigo-500/10 dark:text-indigo-400 inline-block px-3 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-500/20">
                          Due: {new Date(a.dueDate).toLocaleDateString()}
                        </div>
                      </div>
                    </GlassCard>
                  ))
                )}
              </div>
            </motion.div>

            {/* Create Assignment Form */}
            <motion.div variants={item} className="w-full lg:w-[400px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden flex flex-col h-fit sticky top-24">
              <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-lg font-heading font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                  <Plus className="h-5 w-5 text-primary" />
                  Create New Assignment
                </h2>
              </div>
              <form onSubmit={handleCreate} className="p-6 space-y-5">
                <div>
                  <label className="text-sm font-semibold mb-1.5 block text-slate-700 dark:text-slate-300">Title</label>
                  <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="e.g. Intro to Machine Learning" />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1.5 block text-slate-700 dark:text-slate-300">Description (Prompt for AI)</label>
                  <textarea required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full h-32 resize-none rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="Provide clear instructions. The AI will use this to grade submissions." />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1.5 block text-slate-700 dark:text-slate-300">Due Date</label>
                  <input required type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" />
                </div>
                <GradientButton type="submit" loading={creating} className="w-full" icon={<Plus className="h-4 w-4" />}>
                  Publish Assignment
                </GradientButton>
              </form>
            </motion.div>

          </motion.div>
        ) : (
          /* Progress Tracking View */
          <motion.div key="progress" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
            <div className="border-b border-slate-100 dark:border-slate-800 px-6 py-5 bg-slate-50/50 dark:bg-slate-900 flex justify-between items-center">
              <h2 className="font-heading font-bold text-lg flex items-center gap-2 text-slate-900 dark:text-white">
                <Users className="h-5 w-5 text-primary" />
                Student Performance Overview
              </h2>
              <div className="text-sm text-primary bg-primary/10 px-4 py-1.5 rounded-full font-semibold flex items-center gap-1.5 border border-primary/20">
                <Target className="h-4 w-4" />
                Total Students: {progress.length}
              </div>
            </div>
            <div className="flex-1 overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 sticky top-0 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Student Name</th>
                    <th className="px-6 py-4 font-semibold">Email</th>
                    <th className="px-6 py-4 font-semibold text-center">Completed Assignments</th>
                    <th className="px-6 py-4 font-semibold text-center">AI Average Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                  {progress.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-0">
                        <EmptyState icon={Users} title="No Students Yet" description="No students have joined your classes yet." className="border-none bg-transparent" />
                      </td>
                    </tr>
                  ) : (
                    progress.map(student => (
                      <tr key={student._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="font-semibold text-slate-900 dark:text-white">{student.name}</div>
                          <div className="text-xs text-slate-500 mt-0.5 capitalize">{student.department || 'Unassigned'}</div>
                        </td>
                        <td className="px-6 py-4 text-slate-500">{student.email}</td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center justify-center bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 rounded-full h-8 w-8 text-sm font-bold border border-indigo-100 dark:border-indigo-500/20 group-hover:scale-110 transition-transform">
                            {student.completedAssignments}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          {student.averageScore > 0 ? (
                            <div className="flex items-center justify-center">
                              <span className={`font-bold text-lg bg-clip-text text-transparent ${
                                student.averageScore >= 80 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' :
                                student.averageScore >= 60 ? 'bg-gradient-to-r from-amber-500 to-amber-600' : 'bg-gradient-to-r from-rose-500 to-rose-600'
                              }`}>
                                {student.averageScore}%
                              </span>
                            </div>
                          ) : (
                            <span className="text-slate-400 text-xs italic bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">No data</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
