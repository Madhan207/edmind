'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { BarChart3, Users, GraduationCap, ClipboardList, TrendingUp, Loader2, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function AdminAnalyticsPage() {
  const [metrics, setMetrics] = useState<any>(null);
  const [progress, setProgress] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/analytics/platform'), api.get('/analytics/progress')])
      .then(([metricsRes, progressRes]) => {
        setMetrics(metricsRes.data);
        setProgress(progressRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex h-full items-center justify-center">
      <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
    </div>
  );

  const topStudents = [...progress].sort((a, b) => b.averageScore - a.averageScore).slice(0, 5);
  const scoreDistribution = [
    { range: '90-100', count: progress.filter(s => s.averageScore >= 90).length },
    { range: '75-89', count: progress.filter(s => s.averageScore >= 75 && s.averageScore < 90).length },
    { range: '60-74', count: progress.filter(s => s.averageScore >= 60 && s.averageScore < 75).length },
    { range: '40-59', count: progress.filter(s => s.averageScore >= 40 && s.averageScore < 60).length },
    { range: '0-39',  count: progress.filter(s => s.averageScore < 40).length },
  ];
  const pieData = [
    { name: 'Students', value: metrics?.totalStudents || 0 },
    { name: 'Faculty', value: metrics?.totalFaculty || 0 },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="h-8 w-8 text-blue-600" /> Platform Analytics
        </h1>
        <p className="text-gray-500 mt-1">Live performance metrics and academic insights.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Students', value: metrics?.totalStudents || 0, icon: Users, color: 'blue' },
          { label: 'Total Faculty', value: metrics?.totalFaculty || 0, icon: GraduationCap, color: 'emerald' },
          { label: 'Assignments', value: metrics?.totalAssignments || 0, icon: ClipboardList, color: 'purple' },
          { label: 'Platform Avg', value: `${metrics?.platformAverage || 0}%`, icon: TrendingUp, color: 'amber' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm">
            <div className={`p-2.5 rounded-xl bg-${color}-50 dark:bg-${color}-500/10 text-${color}-600 w-fit mb-4`}><Icon className="h-5 w-5" /></div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score Distribution Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-6">Score Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreDistribution} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} cursor={{ fill: '#6366f110' }} />
                <Bar dataKey="count" name="Students" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Breakdown Pie */}
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-6">User Breakdown</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={4}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Legend />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Students */}
      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a]">
          <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2"><Award className="h-4 w-4 text-amber-500" /> Top Performing Students</h3>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-100 dark:border-white/5">
            <tr>
              <th className="px-6 py-3 font-semibold text-gray-500">#</th>
              <th className="px-6 py-3 font-semibold text-gray-500">Student</th>
              <th className="px-6 py-3 font-semibold text-gray-500">Submissions</th>
              <th className="px-6 py-3 font-semibold text-gray-500">Avg Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {topStudents.length === 0 ? (
              <tr><td colSpan={4} className="px-6 py-8 text-center text-gray-500">No student data yet.</td></tr>
            ) : topStudents.map((s, i) => (
              <tr key={s._id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-3 font-bold text-gray-400">#{i + 1}</td>
                <td className="px-6 py-3"><p className="font-semibold text-gray-900 dark:text-white">{s.name}</p><p className="text-xs text-gray-500">{s.email}</p></td>
                <td className="px-6 py-3 text-gray-600">{s.completedAssignments}</td>
                <td className="px-6 py-3">
                  <span className={`font-bold ${s.averageScore >= 80 ? 'text-emerald-600' : s.averageScore >= 60 ? 'text-amber-500' : 'text-rose-500'}`}>{s.averageScore}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
