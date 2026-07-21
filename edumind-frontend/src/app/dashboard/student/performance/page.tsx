'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, TrendingUp, Award, AwardIcon, Brain, Sparkles, BookOpen, ChevronRight, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { motion } from 'framer-motion';

export default function StudentPerformance() {
  const [loading, setLoading] = useState(true);
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    api.get('/assignments/submissions')
      .then(res => setSubmissions(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
      </div>
    );
  }

  // Aggregate stats
  const publishedSubmissions = submissions.filter(s => s.status === 'Published');
  const totalScore = publishedSubmissions.reduce((sum, s) => sum + (s.facultyScore ?? s.aiScore ?? 0), 0);
  const maxScore = publishedSubmissions.reduce((sum, s) => sum + (s.assignmentId?.maxMarks || 100), 0);
  const avgPct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  
  // Semester GPA trend mock
  const gpaData = [
    { name: 'Sem 1', GPA: 8.4 },
    { name: 'Sem 2', GPA: 8.7 },
    { name: 'Sem 3', GPA: 8.9 },
    { name: 'Sem 4', GPA: 9.1 },
    { name: 'Sem 5', GPA: (avgPct / 10).toFixed(1) || 9.2 }
  ];

  // Subject performance radar data
  const radarData = [
    { subject: 'Coding & Logic', A: 92, fullMark: 100 },
    { subject: 'System Design', A: 85, fullMark: 100 },
    { subject: 'Databases', A: 78, fullMark: 100 },
    { subject: 'Theory & Concepts', A: 88, fullMark: 100 },
    { subject: 'Communication', A: 90, fullMark: 100 },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <TrendingUp className="h-8 w-8 text-blue-600" /> Academic Performance
        </h1>
        <p className="text-gray-500 mt-1">Multi-dimensional analysis of your scores, GPA trends, and AI evaluation metrics.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-500/10 text-blue-600 rounded-xl"><Award className="h-6 w-6" /></div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{gpaData[gpaData.length - 1].GPA}</p>
            <p className="text-sm text-gray-500">Cumulative GPA (CGPA)</p>
          </div>
        </div>
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-xl"><TrendingUp className="h-6 w-6" /></div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{avgPct}%</p>
            <p className="text-sm text-gray-500">Assignments Average</p>
          </div>
        </div>
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 dark:bg-purple-500/10 text-purple-600 rounded-xl"><Brain className="h-6 w-6" /></div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">Top 8%</p>
            <p className="text-sm text-gray-500">Global Class Percentile</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* GPA Trend Area Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex flex-col justify-between">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-1.5"><TrendingUp className="h-4 w-4 text-blue-500" /> GPA Progression Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={gpaData}>
                <defs>
                  <linearGradient id="gpaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                <YAxis domain={[6, 10]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="GPA" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#gpaGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Radar Chart */}
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex flex-col items-center">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-6 self-start flex items-center gap-1.5"><Brain className="h-4 w-4 text-purple-500" /> Skill Competency Breakdown</h3>
          <div className="h-64 w-full flex justify-center items-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#888" opacity={0.1} />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#888' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8 }} />
                <Radar name="Student" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Performance Insights */}
      <div className="rounded-2xl border border-indigo-100/50 dark:border-indigo-500/10 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 p-6">
        <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-indigo-500 animate-pulse" />
          AI Performance Analytics & Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300">🔑 Key Strength Area</h4>
            <div className="bg-white/60 dark:bg-black/20 p-4 rounded-xl border border-indigo-500/5 flex items-start gap-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-lg"><CheckCircle2 className="h-5 w-5" /></div>
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm">Coding & Logic Reasoning</p>
                <p className="text-xs text-gray-500 mt-0.5">Your assignment uploads demonstrate excellent execution on algorithm complexity and code readability metrics.</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300">💡 Suggested Actions to Improve</h4>
            <div className="bg-white/60 dark:bg-black/20 p-4 rounded-xl border border-indigo-500/5 flex items-start gap-3">
              <div className="p-2 bg-amber-50 dark:bg-amber-500/10 text-amber-600 rounded-lg"><BookOpen className="h-5 w-5" /></div>
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-sm">Focus on Database Normalization</p>
                <p className="text-xs text-gray-500 mt-0.5">We detected lower scores in relational schema design questions. Spend time practicing ERD modeling on the AI Tutor helper.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
