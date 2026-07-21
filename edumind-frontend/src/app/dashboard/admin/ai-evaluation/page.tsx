'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, BrainCircuit, CheckCircle, Edit3, X, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Submission {
  _id: string;
  assignmentId: { title: string; maxMarks?: number; subject?: string };
  studentId: { name: string; email: string };
  content: string;
  aiScore: number;
  aiFeedback: string;
  detailedEvaluation: any;
  facultyScore?: number;
  facultyFeedback?: string;
  status: 'Pending Review' | 'Published';
  createdAt: string;
}

export default function AdminAIEvaluationPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSub, setSelectedSub] = useState<Submission | null>(null);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      // Admin sees all users; fetch all assignments then submissions
      const assignmentsRes = await api.get('/assignments');
      const allSubs: Submission[] = [];
      for (const a of assignmentsRes.data) {
        try {
          // We'll use the analytics endpoint to get all submissions platform-wide
        } catch (e) {}
      }
      // Use admin analytics endpoint for all submissions
      const res = await api.get('/analytics/submissions');
      setSubmissions(res.data || []);
    } catch (e) {
      console.error(e);
      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  const pendingCount = submissions.filter(s => s.status === 'Pending Review').length;
  const publishedCount = submissions.filter(s => s.status === 'Published').length;
  const avgScore = submissions.length > 0 ? Math.round(submissions.reduce((acc, s) => acc + s.aiScore, 0) / submissions.length) : 0;

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <BrainCircuit className="h-8 w-8 text-purple-600" /> AI Evaluation Monitor
        </h1>
        <p className="text-gray-500 mt-1">Platform-wide view of all AI-graded submissions.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 dark:bg-purple-500/10 text-purple-600 rounded-xl"><BrainCircuit className="h-6 w-6" /></div>
          <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{submissions.length}</p><p className="text-sm text-gray-500">Total Submissions</p></div>
        </div>
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 dark:bg-amber-500/10 text-amber-600 rounded-xl"><Edit3 className="h-6 w-6" /></div>
          <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingCount}</p><p className="text-sm text-gray-500">Pending Review</p></div>
        </div>
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-xl"><TrendingUp className="h-6 w-6" /></div>
          <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{avgScore}%</p><p className="text-sm text-gray-500">Platform Avg Score</p></div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-20rem)]">
        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-purple-600" /></div>
          ) : submissions.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-gray-500 gap-2">
              <BrainCircuit className="h-10 w-10 text-purple-200" />
              <p className="font-medium">No submissions yet on the platform.</p>
              <p className="text-sm">Students need to submit assignments for AI grading to appear here.</p>
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-white dark:bg-[#111] sticky top-0 border-b border-gray-100 dark:border-white/5 z-10">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-500">Student</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Assignment</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">AI Score</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Status</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Submitted</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 text-right">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {submissions.map((sub) => (
                  <tr key={sub._id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4"><p className="font-semibold">{sub.studentId?.name}</p><p className="text-xs text-gray-500">{sub.studentId?.email}</p></td>
                    <td className="px-6 py-4"><p className="font-medium text-gray-700 dark:text-gray-300">{sub.assignmentId?.title}</p><p className="text-xs text-gray-500">{sub.assignmentId?.subject}</p></td>
                    <td className="px-6 py-4"><span className="font-medium bg-purple-50 dark:bg-purple-500/10 text-purple-600 px-2.5 py-1 rounded-md">{sub.aiScore}/{sub.assignmentId?.maxMarks || 100}</span></td>
                    <td className="px-6 py-4">
                      {sub.status === 'Published'
                        ? <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-md text-xs font-medium w-fit"><CheckCircle className="h-3 w-3" /> Published</span>
                        : <span className="flex items-center gap-1 text-amber-600 bg-amber-50 dark:bg-amber-500/10 px-2 py-1 rounded-md text-xs font-medium w-fit"><Edit3 className="h-3 w-3" /> Pending</span>}
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500">{new Date(sub.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => setSelectedSub(sub)} className="px-3 py-1.5 bg-gray-100 dark:bg-white/10 rounded hover:bg-gray-200 dark:hover:bg-white/20 transition-colors text-xs font-medium">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedSub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-purple-50 dark:bg-purple-500/10">
                <h2 className="text-xl font-bold text-purple-900 dark:text-purple-200">Submission Detail</h2>
                <button onClick={() => setSelectedSub(null)} className="p-2 hover:bg-purple-200/50 rounded-full transition-colors"><X className="h-5 w-5" /></button>
              </div>
              <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                <div className="flex justify-between items-center bg-gray-50 dark:bg-[#111] p-4 rounded-xl">
                  <div><p className="text-sm text-gray-500">Student</p><p className="font-bold">{selectedSub.studentId?.name}</p></div>
                  <div className="text-right"><p className="text-sm text-gray-500">AI Score</p><p className="text-2xl font-bold text-purple-600">{selectedSub.aiScore}/{selectedSub.assignmentId?.maxMarks || 100}</p></div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">AI Feedback</p>
                  <div className="bg-purple-50 dark:bg-purple-500/5 p-4 rounded-xl text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{selectedSub.aiFeedback}</div>
                </div>
                {selectedSub.detailedEvaluation?.strengths && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 dark:bg-emerald-500/5 p-4 rounded-xl">
                      <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-2">Strengths</p>
                      <ul className="list-disc pl-4 text-xs text-gray-700 dark:text-gray-300 space-y-1">
                        {selectedSub.detailedEvaluation.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                    <div className="bg-rose-50 dark:bg-rose-500/5 p-4 rounded-xl">
                      <p className="text-sm font-bold text-rose-700 dark:text-rose-400 mb-2">Weaknesses</p>
                      <ul className="list-disc pl-4 text-xs text-gray-700 dark:text-gray-300 space-y-1">
                        {selectedSub.detailedEvaluation.weaknesses.map((w: string, i: number) => <li key={i}>{w}</li>)}
                      </ul>
                    </div>
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Student's Submission</p>
                  <div className="bg-gray-50 dark:bg-[#111] p-4 rounded-xl font-mono text-sm whitespace-pre-wrap max-h-40 overflow-y-auto">{selectedSub.content}</div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
