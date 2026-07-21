'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, BrainCircuit, CheckCircle, Edit3, X } from 'lucide-react';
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

export default function FacultyEvaluationQueue() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSub, setSelectedSub] = useState<Submission | null>(null);
  const [overrideScore, setOverrideScore] = useState<number | ''>('');
  const [overrideFeedback, setOverrideFeedback] = useState('');
  const [reviewing, setReviewing] = useState(false);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const res = await api.get('/assignments/faculty-submissions');
      setSubmissions(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async () => {
    if (!selectedSub) return;
    try {
      setReviewing(true);
      await api.put(`/assignments/submissions/${selectedSub._id}/review`, {
        facultyScore: overrideScore === '' ? selectedSub.aiScore : overrideScore,
        facultyFeedback: overrideFeedback || selectedSub.aiFeedback,
        status: 'Published'
      });
      setSelectedSub(null);
      fetchSubmissions();
    } catch (error) {
      console.error(error);
      alert('Failed to publish review');
    } finally {
      setReviewing(false);
    }
  };

  const pendingCount = submissions.filter(s => s.status === 'Pending Review').length;

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <BrainCircuit className="h-8 w-8 text-purple-600" />
            AI Evaluation Queue
          </h1>
          <p className="text-gray-500 mt-1">Review AI grading and publish final scores.</p>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-500/10 text-amber-600 px-4 py-2 rounded-full font-medium text-sm">
          <Edit3 className="h-4 w-4" />
          <span>{pendingCount} Pending Reviews</span>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-14rem)]">
        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
            </div>
          ) : (
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-white dark:bg-[#111] sticky top-0 border-b border-gray-100 dark:border-white/5 shadow-sm z-10">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-500">Student</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Assignment</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Submitted</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">AI Score</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Status</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {submissions.length === 0 ? (
                  <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">No submissions found.</td></tr>
                ) : (
                  submissions.map((sub) => (
                    <tr key={sub._id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900 dark:text-white">{sub.studentId?.name}</p>
                        <p className="text-xs text-gray-500">{sub.studentId?.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-700 dark:text-gray-300">{sub.assignmentId?.title}</p>
                        <p className="text-xs text-gray-500">{sub.assignmentId?.subject}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-xs">
                        {new Date(sub.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium bg-purple-50 dark:bg-purple-500/10 text-purple-600 px-2.5 py-1 rounded-md">
                          {sub.aiScore} / {sub.assignmentId?.maxMarks || 100}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {sub.status === 'Published' ? (
                          <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-md text-xs font-medium w-fit">
                            <CheckCircle className="h-3 w-3" /> Published
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-amber-600 bg-amber-50 dark:bg-amber-500/10 px-2 py-1 rounded-md text-xs font-medium w-fit">
                            <Edit3 className="h-3 w-3" /> Pending Review
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => {
                            setSelectedSub(sub);
                            setOverrideScore(sub.facultyScore || sub.aiScore);
                            setOverrideFeedback(sub.facultyFeedback || sub.aiFeedback);
                          }}
                          className="px-3 py-1.5 bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-white/20 transition-colors text-xs font-medium"
                        >
                          {sub.status === 'Published' ? 'View Details' : 'Review & Publish'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Review Modal */}
      <AnimatePresence>
        {selectedSub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-gray-200 dark:border-gray-800"
            >
              <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-gray-50/50 dark:bg-[#111]">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  Review Submission <span className="text-gray-400 text-sm font-normal">({selectedSub.studentId?.name})</span>
                </h2>
                <button onClick={() => setSelectedSub(null)} className="p-2 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Left Col: Submission & AI Details */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Student's Work</h3>
                    <div className="bg-gray-50 dark:bg-[#111] p-4 rounded-xl border border-gray-100 dark:border-white/5 text-sm font-mono whitespace-pre-wrap max-h-64 overflow-y-auto">
                      {selectedSub.content}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-purple-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <BrainCircuit className="h-4 w-4" /> AI Evaluation Breakdown
                    </h3>
                    <div className="bg-purple-50/50 dark:bg-purple-500/5 p-4 rounded-xl border border-purple-100 dark:border-purple-500/20 space-y-4">
                      <div className="flex justify-between items-center pb-4 border-b border-purple-100 dark:border-purple-500/20">
                        <span className="font-semibold text-purple-900 dark:text-purple-300">Total AI Score</span>
                        <span className="text-2xl font-bold text-purple-600">{selectedSub.aiScore} / {selectedSub.assignmentId?.maxMarks || 100}</span>
                      </div>
                      
                      {selectedSub.detailedEvaluation?.understanding !== undefined && (
                        <div className="grid grid-cols-2 gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <div className="flex justify-between"><span>Understanding:</span> <span>{selectedSub.detailedEvaluation.understanding}/20</span></div>
                          <div className="flex justify-between"><span>Content Quality:</span> <span>{selectedSub.detailedEvaluation.contentQuality}/20</span></div>
                          <div className="flex justify-between"><span>Grammar:</span> <span>{selectedSub.detailedEvaluation.grammar}/20</span></div>
                          <div className="flex justify-between"><span>Presentation:</span> <span>{selectedSub.detailedEvaluation.presentation}/20</span></div>
                          <div className="flex justify-between font-medium text-rose-600 dark:text-rose-400"><span>Plagiarism Risk:</span> <span>{selectedSub.detailedEvaluation.originality < 10 ? 'HIGH' : 'LOW'}</span></div>
                        </div>
                      )}
                      
                      <div>
                        <p className="text-sm font-semibold mb-1 text-emerald-600">Strengths:</p>
                        <ul className="list-disc pl-4 text-xs text-gray-600 dark:text-gray-400 space-y-1">
                          {selectedSub.detailedEvaluation?.strengths?.map((s:string, i:number) => <li key={i}>{s}</li>) || <li>{selectedSub.aiFeedback}</li>}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Col: Faculty Override */}
                <div className="space-y-6">
                   <div className="bg-blue-50 dark:bg-blue-500/5 p-6 rounded-xl border border-blue-100 dark:border-blue-500/20 h-full flex flex-col">
                      <h3 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-4 flex items-center gap-2">
                        <Edit3 className="h-5 w-5" /> Faculty Override & Publish
                      </h3>
                      
                      <div className="space-y-4 flex-1">
                        <div>
                          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Final Score (Edit to override AI)</label>
                          <input 
                            type="number" 
                            value={overrideScore}
                            onChange={(e) => setOverrideScore(Number(e.target.value))}
                            className="w-full px-4 py-2 bg-white dark:bg-[#1a1a1a] border border-blue-200 dark:border-blue-800 rounded-lg focus:ring-2 focus:ring-blue-500 text-lg font-bold" 
                          />
                        </div>

                        <div className="flex-1 flex flex-col">
                          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Final Faculty Feedback</label>
                          <textarea 
                            value={overrideFeedback}
                            onChange={(e) => setOverrideFeedback(e.target.value)}
                            className="w-full flex-1 min-h-[200px] px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-blue-200 dark:border-blue-800 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none text-sm" 
                            placeholder="Add your own feedback or edit the AI's feedback..."
                          />
                        </div>
                      </div>

                      <button 
                        onClick={handleReview}
                        disabled={reviewing || selectedSub.status === 'Published'}
                        className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-sm hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {reviewing ? <Loader2 className="h-5 w-5 animate-spin" /> : <CheckCircle className="h-5 w-5" />}
                        {selectedSub.status === 'Published' ? 'Already Published' : 'Publish Final Result'}
                      </button>
                   </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
