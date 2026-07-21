'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, FileSpreadsheet, Search, Filter, CheckCircle2, Award, Calendar, ExternalLink, X, BookOpen, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Submission {
  _id: string;
  assignmentId: { title: string; maxMarks?: number; subject?: string };
  studentId: { name: string; email: string };
  content: string;
  aiScore: number;
  aiFeedback: string;
  detailedEvaluation?: any;
  facultyScore?: number;
  facultyFeedback?: string;
  status: 'Pending Review' | 'Published';
  createdAt: string;
}

export default function FacultyResultsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSub, setSelectedSub] = useState<Submission | null>(null);
  const [selectedAssignmentFilter, setSelectedAssignmentFilter] = useState('All');

  useEffect(() => {
    fetchPublishedSubmissions();
  }, []);

  const fetchPublishedSubmissions = async () => {
    try {
      setLoading(true);
      const res = await api.get('/assignments/faculty-submissions');
      // Show only published results
      const published = res.data.filter((s: Submission) => s.status === 'Published');
      setSubmissions(published);
    } catch (error) {
      console.error('Error fetching submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get list of unique assignment titles for the filter dropdown
  const uniqueAssignments = ['All', ...Array.from(new Set(submissions.map(s => s.assignmentId?.title || 'Unknown')))];

  // Filter submissions based on search query and selected assignment filter
  const filteredSubmissions = submissions.filter(sub => {
    const studentName = sub.studentId?.name || '';
    const studentEmail = sub.studentId?.email || '';
    const assignmentTitle = sub.assignmentId?.title || '';
    
    const matchesSearch = studentName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          studentEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          assignmentTitle.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = selectedAssignmentFilter === 'All' || 
                          assignmentTitle === selectedAssignmentFilter;

    return matchesSearch && matchesFilter;
  });

  const getAverageScore = () => {
    if (filteredSubmissions.length === 0) return 0;
    const total = filteredSubmissions.reduce((sum, sub) => sum + (sub.facultyScore ?? sub.aiScore), 0);
    const totalMax = filteredSubmissions.reduce((sum, sub) => sum + (sub.assignmentId?.maxMarks || 100), 0);
    return Math.round((total / totalMax) * 100);
  };

  const getPassingRate = () => {
    if (filteredSubmissions.length === 0) return 0;
    const passingCount = filteredSubmissions.filter(sub => {
      const score = sub.facultyScore ?? sub.aiScore;
      const max = sub.assignmentId?.maxMarks || 100;
      return (score / max) >= 0.5; // 50% passing threshold
    }).length;
    return Math.round((passingCount / filteredSubmissions.length) * 100);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="h-8 w-8 text-emerald-600" />
            Class Results & Transcripts
          </h1>
          <p className="text-gray-500 mt-1">Analyze class performance, view published grading, and inspect student scorecards.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-xl">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Average Class Score</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : `${getAverageScore()}%`}
            </h3>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-500/10 text-blue-600 rounded-xl">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Class Passing Rate</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : `${getPassingRate()}%`}
            </h3>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 dark:bg-purple-500/10 text-purple-600 rounded-xl">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Graded Submissions</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : filteredSubmissions.length}
            </h3>
          </div>
        </div>
      </div>

      {/* Main Results Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col">
        {/* Table Filters */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by student or assignment..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="h-4 w-4 text-slate-400" />
            <select
              value={selectedAssignmentFilter}
              onChange={(e) => setSelectedAssignmentFilter(e.target.value)}
              className="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 flex-1 md:flex-none"
            >
              {uniqueAssignments.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
            </div>
          ) : filteredSubmissions.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              <FileSpreadsheet className="h-12 w-12 mx-auto text-slate-300 mb-3" />
              <h3 className="font-semibold text-slate-700 dark:text-slate-300">No Published Results Found</h3>
              <p className="text-sm text-slate-400 mt-1">Perform AI evaluations and publish them to see results here.</p>
            </div>
          ) : (
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-semibold">Student</th>
                  <th className="px-6 py-4 font-semibold">Assignment</th>
                  <th className="px-6 py-4 font-semibold">Graded Date</th>
                  <th className="px-6 py-4 font-semibold text-center">Score</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {filteredSubmissions.map((sub) => {
                  const finalScore = sub.facultyScore ?? sub.aiScore;
                  const maxMarks = sub.assignmentId?.maxMarks || 100;
                  const ratio = finalScore / maxMarks;
                  
                  return (
                    <tr key={sub._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900 dark:text-white">{sub.studentId?.name}</div>
                        <div className="text-xs text-slate-400">{sub.studentId?.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-700 dark:text-slate-300">{sub.assignmentId?.title}</div>
                        <div className="text-xs text-slate-400">{sub.assignmentId?.subject}</div>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center px-3 py-1.5 rounded-xl font-bold text-sm ${
                          ratio >= 0.8 ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600' :
                          ratio >= 0.6 ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600' : 'bg-rose-50 dark:bg-rose-500/10 text-rose-600'
                        }`}>
                          {finalScore} / {maxMarks}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => setSelectedSub(sub)}
                          className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white rounded-lg transition-colors"
                        >
                          View Transcript
                          <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Transcript Modal */}
      <AnimatePresence>
        {selectedSub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800"
            >
              {/* Modal Header */}
              <div className="p-4 border-b border-slate-100 dark:border-white/5 flex items-center justify-between bg-slate-50/50 dark:bg-[#111]">
                <h2 className="text-xl font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                  <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
                  Academic Transcript
                </h2>
                <button
                  onClick={() => setSelectedSub(null)}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Left Column: Student Details & Submission */}
                <div className="space-y-6">
                  <div className="bg-slate-50 dark:bg-[#111] p-4 rounded-xl border border-slate-100 dark:border-white/5">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Student Information</h3>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center font-bold">
                        <User className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">{selectedSub.studentId?.name}</h4>
                        <p className="text-xs text-slate-500">{selectedSub.studentId?.email}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Student Submission Content</h3>
                    <div className="bg-slate-50 dark:bg-[#111] p-4 rounded-xl border border-slate-100 dark:border-white/5 text-sm font-mono whitespace-pre-wrap max-h-60 overflow-y-auto text-slate-800 dark:text-slate-300">
                      {selectedSub.content}
                    </div>
                  </div>

                  {selectedSub.detailedEvaluation && (
                    <div>
                      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">AI Score Breakdown</h3>
                      <div className="grid grid-cols-2 gap-3 text-sm bg-slate-50 dark:bg-[#111] p-4 rounded-xl border border-slate-100 dark:border-white/5">
                        <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                          <span className="text-slate-500">Understanding:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedSub.detailedEvaluation.understanding}/20</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                          <span className="text-slate-500">Quality:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedSub.detailedEvaluation.contentQuality}/20</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                          <span className="text-slate-500">Grammar:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedSub.detailedEvaluation.grammar}/20</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
                          <span className="text-slate-500">Presentation:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedSub.detailedEvaluation.presentation}/20</span>
                        </div>
                        <div className="flex justify-between col-span-2 pt-1.5">
                          <span className="text-slate-500 font-medium">Plagiarism Risk:</span>
                          <span className={`font-semibold px-2 py-0.5 rounded text-xs ${
                            selectedSub.detailedEvaluation.originality >= 15
                              ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600'
                              : 'bg-rose-50 dark:bg-rose-500/10 text-rose-600'
                          }`}>
                            {selectedSub.detailedEvaluation.originality >= 15 ? 'LOW' : 'HIGH'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: AI Feedback & Faculty Override */}
                <div className="space-y-6">
                  <div className="bg-emerald-50/50 dark:bg-emerald-500/5 p-5 rounded-xl border border-emerald-100 dark:border-emerald-500/20">
                    <h3 className="text-sm font-bold text-emerald-950 dark:text-emerald-300 mb-2">AI Feedback & Scores</h3>
                    <div className="flex justify-between items-center pb-3 border-b border-emerald-100 dark:border-emerald-500/20">
                      <span className="text-emerald-800 dark:text-emerald-400 font-medium text-sm">Graded AI Score:</span>
                      <span className="text-xl font-bold text-emerald-600">{selectedSub.aiScore} / {selectedSub.assignmentId?.maxMarks || 100}</span>
                    </div>
                    <p className="text-xs text-emerald-800 dark:text-emerald-400 mt-3 italic whitespace-pre-wrap">
                      "{selectedSub.aiFeedback}"
                    </p>
                  </div>

                  <div className="bg-indigo-50/50 dark:bg-indigo-500/5 p-5 rounded-xl border border-indigo-100 dark:border-indigo-500/20">
                    <h3 className="text-sm font-bold text-indigo-950 dark:text-indigo-300 mb-2">Faculty Official Result</h3>
                    <div className="flex justify-between items-center pb-3 border-b border-indigo-100 dark:border-indigo-500/20">
                      <span className="text-indigo-800 dark:text-indigo-400 font-medium text-sm">Official Score:</span>
                      <span className="text-xl font-bold text-indigo-600">
                        {selectedSub.facultyScore ?? selectedSub.aiScore} / {selectedSub.assignmentId?.maxMarks || 100}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mt-3 whitespace-pre-wrap">
                      {selectedSub.facultyFeedback || "No override feedback provided. AI feedback accepted as official."}
                    </p>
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
