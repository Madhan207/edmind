'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, Award, Printer, X, Download, ShieldCheck, Calendar, BookOpen, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Submission {
  _id: string;
  assignmentId: { title: string; maxMarks?: number; subject?: string };
  aiScore: number;
  facultyScore?: number;
  facultyFeedback?: string;
  status: 'Pending Review' | 'Published';
  createdAt: string;
}

export default function StudentCertificates() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState<Submission | null>(null);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const res = await api.get('/assignments/submissions');
      // A certificate is generated for any Published submission with a score >= 80%
      setSubmissions(res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const certificates = submissions.filter(sub => {
    const finalScore = sub.facultyScore ?? sub.aiScore;
    const maxMarks = sub.assignmentId?.maxMarks || 100;
    const percentage = (finalScore / maxMarks) * 100;
    return sub.status === 'Published' && percentage >= 80;
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300 print:p-0 print:m-0 print:bg-white print:text-black">
      {/* Header (Hidden in Print) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Award className="h-8 w-8 text-yellow-500" />
            Certificates & Credentials
          </h1>
          <p className="text-gray-500 mt-1">View, verify, and print your generated certificates of academic excellence.</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20 print:hidden">
          <Loader2 className="h-10 w-10 animate-spin text-yellow-500" />
        </div>
      ) : certificates.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 dark:bg-white/5 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 max-w-2xl mx-auto print:hidden">
          <Award className="h-16 w-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">No Certificates Available</h3>
          <p className="text-sm text-gray-500 max-w-sm mx-auto">
            Earn certificates of Academic Excellence by scoring **80% or higher** on assignments graded and published by faculty.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:hidden">
          {certificates.map((cert, index) => {
            const finalScore = cert.facultyScore ?? cert.aiScore;
            const maxMarks = cert.assignmentId?.maxMarks || 100;
            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                key={cert._id}
                className="group rounded-2xl border border-yellow-100 dark:border-yellow-500/10 bg-gradient-to-br from-white to-yellow-50/20 dark:from-[#111] dark:to-yellow-500/[0.02] p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="h-12 w-12 rounded-xl bg-yellow-100 dark:bg-yellow-500/10 text-yellow-600 flex items-center justify-center">
                      <Award className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 px-2.5 py-1 rounded-md">
                      Score: {finalScore}/{maxMarks}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white leading-snug group-hover:text-yellow-600 transition-colors">
                    Academic Excellence
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 font-mono uppercase tracking-wider">
                    {cert.assignmentId?.subject || 'Core Subject'}
                  </p>
                  <p className="text-sm text-gray-500 mt-3 line-clamp-2">
                    Awarded for exceptional performance in the assignment: <span className="font-medium text-gray-700 dark:text-gray-300">"{cert.assignmentId?.title}"</span>
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    Awarded: {new Date(cert.createdAt).toLocaleDateString()}
                  </span>
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="px-3.5 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-all"
                  >
                    View Certificate
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Certificate Viewer Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md print:bg-white print:p-0 print:static print:h-screen print:w-screen">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-3xl shadow-2xl w-full max-w-4xl border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col print:border-none print:shadow-none print:static"
            >
              {/* Modal Controls (Hidden in Print) */}
              <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-[#111] flex items-center justify-between print:hidden">
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  Verified Digital Credential
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 text-white dark:bg-white/10 hover:bg-black rounded-lg text-xs font-medium transition-all"
                  >
                    <Printer className="h-3.5 w-3.5" /> Print / Save PDF
                  </button>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-white/5 rounded-full transition-colors text-gray-500"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Verified Certificate Template Layout */}
              <div className="p-8 md:p-16 flex flex-col items-center justify-center text-center bg-radial-gradient from-yellow-500/5 to-transparent relative min-h-[550px] print:bg-white print:text-black">
                {/* Border Frame */}
                <div className="absolute inset-4 md:inset-8 border-4 border-double border-yellow-600/40 rounded-xl pointer-events-none print:border-yellow-600"></div>
                <div className="absolute inset-6 md:inset-10 border border-yellow-600/20 rounded-lg pointer-events-none"></div>

                {/* Seal / Emblem */}
                <div className="relative mb-6">
                  <Award className="h-20 w-20 text-yellow-500 stroke-[1.25]" />
                  <Star className="h-6 w-6 text-yellow-600 fill-yellow-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>

                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white tracking-wide uppercase print:text-black">
                  Certificate of Academic Excellence
                </h2>
                <p className="text-xs md:text-sm font-sans text-gray-500 uppercase tracking-widest mt-2 font-medium">
                  This Credential is proudly presented to
                </p>

                <h3 className="text-3xl md:text-4xl font-serif italic font-semibold text-yellow-600 dark:text-yellow-500 my-6 print:text-yellow-600">
                  Madhan Kumar
                </h3>

                <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed font-serif print:text-gray-700">
                  for demonstrating outstanding proficiency and academic performance in the course assignment
                  <span className="block font-sans font-bold text-gray-900 dark:text-white mt-1 italic print:text-black">
                    "{selectedCert.assignmentId?.title}"
                  </span>
                </p>

                <div className="mt-12 grid grid-cols-2 gap-12 w-full max-w-lg border-t border-gray-100 dark:border-white/5 pt-8 print:border-gray-300">
                  <div className="flex flex-col items-center">
                    <p className="font-serif italic text-gray-800 dark:text-gray-200 font-semibold print:text-black">EduMind AI Core</p>
                    <div className="h-0.5 w-32 bg-gray-200 dark:bg-gray-800 my-1"></div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider flex items-center gap-1 font-sans">
                      <ShieldCheck className="h-3 w-3 text-emerald-500" />
                      AI Verifier
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <p className="font-serif italic text-gray-800 dark:text-gray-200 font-semibold print:text-black">Faculty Board</p>
                    <div className="h-0.5 w-32 bg-gray-200 dark:bg-gray-800 my-1"></div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider flex items-center gap-1 font-sans">
                      <Calendar className="h-3 w-3 text-blue-500" />
                      {new Date(selectedCert.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-10 right-10 text-[9px] text-gray-400 font-mono tracking-tight print:bottom-12 print:right-12">
                  Credential ID: {selectedCert._id.toUpperCase()}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
