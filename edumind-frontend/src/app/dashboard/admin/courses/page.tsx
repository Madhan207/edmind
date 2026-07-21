'use client';

import { useState } from 'react';
import { Library, Plus, Search, Edit, Trash2, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Course {
  id: number; code: string; name: string; duration: string; type: string; department: string;
}

export default function AdminCoursesPage() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, code: 'CS101', name: 'B.Tech Computer Science', duration: '4 Years', type: 'Undergraduate', department: 'Computer Science' },
    { id: 2, code: 'IT101', name: 'B.Tech Information Technology', duration: '4 Years', type: 'Undergraduate', department: 'Information Technology' },
    { id: 3, code: 'MSCS', name: 'M.Tech Computer Science', duration: '2 Years', type: 'Postgraduate', department: 'Computer Science' },
  ]);
  const [form, setForm] = useState({ code: '', name: '', duration: '', type: 'Undergraduate', department: '' });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 600));
    setCourses(prev => [...prev, { ...form, id: Date.now() }]);
    setForm({ code: '', name: '', duration: '', type: 'Undergraduate', department: '' });
    setShowModal(false);
    setSaving(false);
  };

  const handleDelete = (id: number) => setCourses(prev => prev.filter(c => c.id !== id));

  const filtered = courses.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Library className="h-8 w-8 text-indigo-600" /> Courses / Programs
          </h1>
          <p className="text-gray-500 mt-1">Manage academic degree programs and courses.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-indigo-700 transition-colors">
          <Plus className="h-4 w-4" /> Add Course
        </button>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-14rem)]">
        <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a]">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input type="text" placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white dark:bg-[#111] sticky top-0 border-b border-gray-100 dark:border-white/5 z-10">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-500">Code & Name</th>
                <th className="px-6 py-4 font-semibold text-gray-500">Department</th>
                <th className="px-6 py-4 font-semibold text-gray-500">Type</th>
                <th className="px-6 py-4 font-semibold text-gray-500">Duration</th>
                <th className="px-6 py-4 font-semibold text-gray-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {filtered.map((c, i) => (
                <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} key={c.id}
                  className="hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4"><p className="font-bold text-gray-900 dark:text-white">{c.code}</p><p className="text-sm text-gray-500">{c.name}</p></td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{c.department}</td>
                  <td className="px-6 py-4"><span className="font-medium bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 px-2.5 py-1 rounded-md text-xs">{c.type}</span></td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{c.duration}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleDelete(c.id)} className="p-1.5 text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-indigo-50 dark:bg-indigo-500/10">
                <h2 className="text-xl font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-2"><Library className="h-5 w-5" /> Add New Course</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-indigo-200/50 rounded-full transition-colors"><X className="h-5 w-5" /></button>
              </div>
              <form onSubmit={handleAdd} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Course Code *</label>
                    <input required value={form.code} onChange={e => setForm({...form, code: e.target.value})} placeholder="e.g. CS301"
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Duration *</label>
                    <input required value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} placeholder="e.g. 4 Years"
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Course Name *</label>
                  <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. B.Tech Artificial Intelligence"
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Department *</label>
                  <input required value={form.department} onChange={e => setForm({...form, department: e.target.value})} placeholder="e.g. Computer Science"
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Type</label>
                  <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500">
                    <option>Undergraduate</option>
                    <option>Postgraduate</option>
                    <option>Diploma</option>
                    <option>Certificate</option>
                  </select>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-100 dark:bg-white/10 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">Cancel</button>
                  <button type="submit" disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50">
                    {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : 'Add Course'}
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
