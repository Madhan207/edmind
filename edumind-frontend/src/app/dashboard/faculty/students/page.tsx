'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, Users, Search, Edit3, X, Save, ShieldCheck, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Student {
  _id: string;
  name: string;
  email: string;
  department?: string;
  course?: string;
  yearOfStudy?: string;
  completedAssignments: number;
  averageScore: number;
  cgpa: number;
  attendance: number;
}

export default function FacultyStudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Modal Edit state
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ cgpa: 8.5, attendance: 80, course: '', yearOfStudy: '' });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/users/students');
      setStudents(res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (student: Student) => {
    setSelectedStudent(student);
    setForm({
      cgpa: student.cgpa,
      attendance: student.attendance,
      course: student.course || '',
      yearOfStudy: student.yearOfStudy || ''
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;
    try {
      setSaving(true);
      await api.put(`/users/students/${selectedStudent._id}/academic`, form);
      // Refresh local list
      setStudents(prev => prev.map(s => s._id === selectedStudent._id ? { ...s, cgpa: form.cgpa, attendance: form.attendance, course: form.course, yearOfStudy: form.yearOfStudy } : s));
      setSelectedStudent(null);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to update academic data');
    } finally {
      setSaving(false);
    }
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <Users className="h-8 w-8 text-blue-600" />
          Student Academics Tracker
        </h1>
        <p className="text-gray-500 mt-1">Monitor student learning progress, inspect CGPA ratings, and manage attendance status.</p>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-14rem)]">
        <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a] flex items-center justify-between">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <span className="text-xs text-gray-400 font-mono">{filtered.length} student{filtered.length !== 1 ? 's' : ''} active</span>
        </div>

        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-white dark:bg-[#111] sticky top-0 border-b border-gray-100 dark:border-white/5 z-10">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-500">Student Profile</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Course & Year</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Completed Assignments</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Attendance</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">CGPA</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">No students found.</td>
                  </tr>
                ) : (
                  filtered.map((student) => (
                    <tr key={student._id} className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900 dark:text-white">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.email}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900 dark:text-white">{student.course || 'Not set'}</span>
                          <span className="text-xs">{student.yearOfStudy || 'Not set'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                        {student.completedAssignments}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`font-semibold px-2 py-0.5 rounded text-xs ${
                          student.attendance >= 75 ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10' : 'text-rose-600 bg-rose-50 dark:bg-rose-500/10'
                        }`}>
                          {student.attendance}%
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-gray-900 dark:text-white text-base">
                          {student.cgpa.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => handleEditClick(student)}
                          className="px-3 py-1.5 bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 hover:bg-blue-100 rounded-lg text-xs font-semibold flex items-center gap-1.5 ml-auto transition-all"
                        >
                          <Edit3 className="h-3.5 w-3.5" /> Edit Academics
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

      {/* Edit Academic Dialog Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-md border border-gray-200 dark:border-gray-800 overflow-hidden"
            >
              <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-blue-50 dark:bg-blue-500/10">
                <h2 className="text-lg font-bold text-blue-900 dark:text-blue-200 flex items-center gap-2">
                  <GraduationCap className="h-5 w-5" />
                  Edit Academic Data
                </h2>
                <button 
                  onClick={() => setSelectedStudent(null)}
                  className="p-2 hover:bg-blue-200/50 rounded-full transition-colors text-blue-700 dark:text-blue-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div className="bg-gray-50 dark:bg-[#111] p-3 rounded-xl mb-4 border border-gray-100 dark:border-white/5">
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Editing Profile</p>
                  <p className="font-bold text-sm text-gray-900 dark:text-white mt-0.5">{selectedStudent.name}</p>
                  <p className="text-xs text-gray-500">{selectedStudent.email}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Course</label>
                  <input 
                    type="text"
                    value={form.course}
                    onChange={e => setForm({ ...form, course: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Year of Study</label>
                  <input 
                    type="text"
                    value={form.yearOfStudy}
                    onChange={e => setForm({ ...form, yearOfStudy: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">CGPA Rating *</label>
                  <input 
                    required 
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={form.cgpa}
                    onChange={e => setForm({ ...form, cgpa: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Attendance Percentage *</label>
                  <input 
                    required 
                    type="number"
                    min="0"
                    max="100"
                    value={form.attendance}
                    onChange={e => setForm({ ...form, attendance: Math.round(Number(e.target.value)) })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setSelectedStudent(null)}
                    className="px-4 py-2 bg-gray-100 dark:bg-white/10 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                  >
                    {saving ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
                    ) : (
                      <><Save className="h-4 w-4" /> Save Changes</>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
