'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, FileSpreadsheet, Award, TrendingUp, AlertCircle, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Submission {
  _id: string;
  assignmentId: { title: string; maxMarks?: number; subject?: string };
  studentId: string;
  content: string;
  aiScore: number;
  aiFeedback: string;
  detailedEvaluation: any;
  facultyScore?: number;
  facultyFeedback?: string;
  status: 'Pending Review' | 'Published';
  createdAt: string;
}

export default function StudentResultsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState<Submission | null>(null);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const res = await api.get('/assignments/submissions');
      // Only show published results
      const published = res.data.filter((s: Submission) => s.status === 'Published');
      setSubmissions(published);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = submissions.map((sub, index) => ({
    name: `A${index + 1}`,
    score: sub.facultyScore ?? sub.aiScore,
  }));

  const averageScore = submissions.length > 0 
    ? Math.round(submissions.reduce((acc, sub) => acc + (sub.facultyScore ?? sub.aiScore), 0) / submissions.length)
    : 0;

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="h-8 w-8 text-emerald-600" />
            My Results & Performance
          </h1>
          <p className="text-gray-500 mt-1">View your official published grades and faculty feedback.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Chart & Stats */}
        <div className="space-y-6">
           <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden p-6">
             <div className="flex items-center gap-3 mb-2">
               <div className="p-2.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-xl">
                 <Award className="h-5 w-5" />
               </div>
               <h3 className="font-semibold text-gray-900 dark:text-white">Overall Average</h3>
             </div>
             <h2 className="text-4xl font-bold mt-4">{averageScore}%</h2>
             <p className="text-sm text-gray-500 mt-1">Across {submissions.length} published results</p>
           </div>

           <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden p-6">
             <h3 className="font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
               <TrendingUp className="h-4 w-4 text-emerald-500" />
               Performance Trend
             </h3>
             <div className="h-[200px] w-full">
                {submissions.length < 2 ? (
                  <div className="h-full flex items-center justify-center text-sm text-gray-400 text-center">
                    Not enough data to show trend.<br/>Submit more assignments.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" opacity={0.1} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} dy={10} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{ stroke: '#10b981', strokeWidth: 1, strokeDasharray: '4 4' }}
                      />
                      <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
             </div>
           </div>
        </div>

        {/* Right Col: Results List */}
        <div className="lg:col-span-2 rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-16rem)]">
          <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a]">
            <h3 className="font-semibold text-gray-900 dark:text-white">Published Results</h3>
          </div>
          
          <div className="flex-1 overflow-auto p-4 space-y-3">
            {loading ? (
              <div className="flex h-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
              </div>
            ) : submissions.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-2">
                <AlertCircle className="h-8 w-8" />
                <p>No published results yet.</p>
              </div>
            ) : (
              submissions.map((sub) => {
                const finalScore = sub.facultyScore ?? sub.aiScore;
                const maxMarks = sub.assignmentId?.maxMarks || 100;
                const percentage = (finalScore / maxMarks) * 100;
                
                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={sub._id} 
                    onClick={() => setSelectedResult(sub)}
                    className="group cursor-pointer flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/[0.02] hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:border-emerald-200 dark:hover:border-emerald-500/30 transition-all"
                  >
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {sub.assignmentId?.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">{sub.assignmentId?.subject}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className={`text-xl font-bold ${percentage >= 80 ? 'text-emerald-600' : percentage >= 60 ? 'text-amber-500' : 'text-rose-500'}`}>
                          {finalScore} / {maxMarks}
                        </p>
                        <p className="text-xs text-gray-400">Final Score</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Result Modal */}
      <AnimatePresence>
        {selectedResult && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden border border-gray-200 dark:border-gray-800"
            >
              <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-emerald-50 dark:bg-emerald-500/10 text-emerald-900 dark:text-emerald-100">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  Official Result: {selectedResult.assignmentId?.title}
                </h2>
                <button onClick={() => setSelectedResult(null)} className="p-2 hover:bg-emerald-200 dark:hover:bg-emerald-500/30 rounded-full transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                
                <div className="flex justify-between items-center bg-gray-50 dark:bg-[#111] p-4 rounded-xl border border-gray-100 dark:border-white/5">
                   <div>
                     <p className="text-sm font-medium text-gray-500">Final Awarded Score</p>
                     <p className="text-4xl font-bold mt-1 text-gray-900 dark:text-white">
                       {selectedResult.facultyScore ?? selectedResult.aiScore} 
                       <span className="text-lg text-gray-400 ml-1">/ {selectedResult.assignmentId?.maxMarks || 100}</span>
                     </p>
                   </div>
                   <div className="text-right text-xs text-gray-500">
                     <p>Graded via: {selectedResult.facultyScore ? 'Faculty Override' : 'AI Autograder'}</p>
                     <p className="mt-1">Date: {new Date(selectedResult.createdAt).toLocaleDateString()}</p>
                   </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Faculty Feedback / Final Remarks</h3>
                  <div className="bg-blue-50 dark:bg-blue-500/5 p-4 rounded-xl border border-blue-100 dark:border-blue-500/20 text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed">
                    {selectedResult.facultyFeedback || selectedResult.aiFeedback}
                  </div>
                </div>

                {selectedResult.detailedEvaluation?.strengths && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50/50 dark:bg-emerald-500/5 p-4 rounded-xl border border-emerald-100 dark:border-emerald-500/20">
                      <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-2">Strengths</h4>
                      <ul className="list-disc pl-4 text-xs text-gray-700 dark:text-gray-300 space-y-1">
                        {selectedResult.detailedEvaluation.strengths.map((s:string, i:number) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                    <div className="bg-rose-50/50 dark:bg-rose-500/5 p-4 rounded-xl border border-rose-100 dark:border-rose-500/20">
                      <h4 className="text-sm font-bold text-rose-700 dark:text-rose-400 mb-2">Areas to Improve</h4>
                      <ul className="list-disc pl-4 text-xs text-gray-700 dark:text-gray-300 space-y-1">
                        {selectedResult.detailedEvaluation.weaknesses.map((w:string, i:number) => <li key={i}>{w}</li>)}
                      </ul>
                    </div>
                  </div>
                )}
                
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
