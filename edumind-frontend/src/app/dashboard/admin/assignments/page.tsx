'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, ClipboardList, Plus, Search, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface Assignment {
  _id: string;
  title: string;
  subject?: string;
  department?: string;
  maxMarks?: number;
  difficulty?: string;
  dueDate: string;
  createdBy: { name: string };
}

export default function AdminAssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: '', subject: '', department: '', maxMarks: 100, difficulty: 'Medium', dueDate: '', description: '', rubric: '' });

  useEffect(() => { fetchAssignments(); }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const res = await api.get('/assignments');
      setAssignments(res.data);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/assignments', form);
      await fetchAssignments();
      setForm({ title: '', subject: '', department: '', maxMarks: 100, difficulty: 'Medium', dueDate: '', description: '', rubric: '' });
      setShowModal(false);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to create assignment');
    } finally { setSaving(false); }
  };

  const filtered = assignments.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    (a.subject && a.subject.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <ClipboardList className="h-8 w-8 text-purple-600" /> Platform Assignments
          </h1>
          <p className="text-gray-500 mt-1">Global view of all assignments active on the platform.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-purple-700 transition-colors">
          <Plus className="h-4 w-4" /> Create Assignment
        </button>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-14rem)]">
        <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a]">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input type="text" placeholder="Search assignments..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
        </div>
        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-purple-600" /></div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-white dark:bg-[#111] sticky top-0 border-b border-gray-100 dark:border-white/5 z-10">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-500">Title & Subject</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Created By</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Difficulty</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Max Marks</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Due Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {filtered.length === 0 ? (
                  <tr><td colSpan={5} className="px-6 py-16 text-center text-gray-500">No assignments found. Create one!</td></tr>
                ) : filtered.map((a) => (
                  <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={a._id} className="hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4"><p className="font-bold text-gray-900 dark:text-white">{a.title}</p><p className="text-xs text-gray-500">{a.subject || 'General'}</p></td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{a.createdBy?.name || 'Unknown'}</td>
                    <td className="px-6 py-4">
                      <span className={`font-medium px-2.5 py-1 rounded-md text-xs ${a.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600' : a.difficulty === 'Hard' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}>
                        {a.difficulty || 'Medium'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{a.maxMarks || 100}</td>
                    <td className="px-6 py-4"><span className="font-medium bg-purple-50 dark:bg-purple-500/10 text-purple-600 px-2.5 py-1 rounded-md text-xs">{new Date(a.dueDate).toLocaleDateString()}</span></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-2xl border border-gray-200 dark:border-gray-800 overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-purple-50 dark:bg-purple-500/10 flex-shrink-0">
                <h2 className="text-xl font-bold text-purple-900 dark:text-purple-200 flex items-center gap-2"><ClipboardList className="h-5 w-5" /> Create Assignment</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-purple-200/50 rounded-full transition-colors"><X className="h-5 w-5" /></button>
              </div>
              <form onSubmit={handleAdd} className="p-6 space-y-4 overflow-y-auto flex-1">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1.5">Title *</label>
                    <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. Implement a Linked List"
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Subject</label>
                    <input value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="e.g. Data Structures"
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Department</label>
                    <input value={form.department} onChange={e => setForm({...form, department: e.target.value})} placeholder="e.g. Computer Science"
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Difficulty</label>
                    <select value={form.difficulty} onChange={e => setForm({...form, difficulty: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500">
                      <option>Easy</option><option>Medium</option><option>Hard</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Max Marks</label>
                    <input type="number" value={form.maxMarks} onChange={e => setForm({...form, maxMarks: Number(e.target.value)})}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1.5">Due Date *</label>
                    <input required type="datetime-local" value={form.dueDate} onChange={e => setForm({...form, dueDate: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1.5">Description / Prompt *</label>
                    <textarea required rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Full assignment description..."
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 resize-none" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1.5">Grading Rubric (optional)</label>
                    <textarea rows={3} value={form.rubric} onChange={e => setForm({...form, rubric: e.target.value})} placeholder="e.g. 30% Logic, 30% Accuracy, 40% Presentation..."
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 resize-none font-mono" />
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-100 dark:bg-white/10 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">Cancel</button>
                  <button type="submit" disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors disabled:opacity-50">
                    {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Creating...</> : 'Create Assignment'}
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
