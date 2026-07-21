'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, FileSpreadsheet, Award, CheckCircle, Edit3, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

interface Submission {
  _id: string;
  assignmentId: { title: string; maxMarks?: number; subject?: string };
  studentId: { name: string; email: string };
  aiScore: number;
  facultyScore?: number;
  status: 'Pending Review' | 'Published';
  createdAt: string;
}

export default function AdminResultsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'Published' | 'Pending Review'>('all');

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const res = await api.get('/analytics/submissions');
      setSubmissions(res.data || []);
    } catch (e) {
      console.error(e);
      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = filter === 'all' ? submissions : submissions.filter(s => s.status === filter);

  const publishedCount = submissions.filter(s => s.status === 'Published').length;
  const pendingCount = submissions.filter(s => s.status === 'Pending Review').length;
  const avgScore = submissions.length > 0
    ? Math.round(submissions.reduce((acc, s) => acc + (s.facultyScore ?? s.aiScore), 0) / submissions.length)
    : 0;

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <FileSpreadsheet className="h-8 w-8 text-emerald-600" /> Results Management
        </h1>
        <p className="text-gray-500 mt-1">Platform-wide results overview for all students and assignments.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-xl"><CheckCircle className="h-6 w-6" /></div>
          <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{publishedCount}</p><p className="text-sm text-gray-500">Published Results</p></div>
        </div>
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 dark:bg-amber-500/10 text-amber-600 rounded-xl"><Edit3 className="h-6 w-6" /></div>
          <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingCount}</p><p className="text-sm text-gray-500">Awaiting Review</p></div>
        </div>
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-500/10 text-blue-600 rounded-xl"><TrendingUp className="h-6 w-6" /></div>
          <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{avgScore}%</p><p className="text-sm text-gray-500">Platform Average</p></div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-22rem)]">
        <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a] flex items-center gap-2">
          {(['all', 'Published', 'Pending Review'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === f ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 hover:bg-gray-200'}`}>
              {f === 'all' ? 'All Results' : f}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-emerald-600" /></div>
          ) : filtered.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-gray-500 gap-2">
              <Award className="h-10 w-10 text-emerald-200" />
              <p className="font-medium">No results match this filter.</p>
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-white dark:bg-[#111] sticky top-0 border-b border-gray-100 dark:border-white/5 z-10">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-500">Student</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Assignment</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">AI Score</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Final Score</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Status</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {filtered.map((sub) => {
                  const finalScore = sub.facultyScore ?? sub.aiScore;
                  const maxMarks = sub.assignmentId?.maxMarks || 100;
                  const pct = Math.round((finalScore / maxMarks) * 100);
                  return (
                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={sub._id}
                      className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4"><p className="font-semibold text-gray-900 dark:text-white">{sub.studentId?.name}</p><p className="text-xs text-gray-500">{sub.studentId?.email}</p></td>
                      <td className="px-6 py-4"><p className="font-medium text-gray-700 dark:text-gray-300">{sub.assignmentId?.title}</p><p className="text-xs text-gray-500">{sub.assignmentId?.subject}</p></td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{sub.aiScore}/{maxMarks}</td>
                      <td className="px-6 py-4">
                        <span className={`font-bold text-lg ${pct >= 80 ? 'text-emerald-600' : pct >= 60 ? 'text-amber-500' : 'text-rose-500'}`}>{finalScore}</span>
                        <span className="text-gray-400 text-xs ml-1">/{maxMarks}</span>
                      </td>
                      <td className="px-6 py-4">
                        {sub.status === 'Published'
                          ? <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-md text-xs font-medium w-fit"><CheckCircle className="h-3 w-3" /> Published</span>
                          : <span className="flex items-center gap-1 text-amber-600 bg-amber-50 dark:bg-amber-500/10 px-2 py-1 rounded-md text-xs font-medium w-fit"><Edit3 className="h-3 w-3" /> Pending</span>}
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500">{new Date(sub.createdAt).toLocaleDateString()}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
