'use client';

import { useState } from 'react';
import { Building2, Plus, Trash2, Search, X, Loader2, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Department {
  id: number;
  name: string;
  hod: string;
  facultyCount: number;
  studentCount: number;
}

export default function AdminDepartmentsPage() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [departments, setDepartments] = useState<Department[]>([
    { id: 1, name: 'Computer Science & Engineering', hod: 'Dr. Alan Turing', facultyCount: 24, studentCount: 450 },
    { id: 2, name: 'Information Technology', hod: 'Dr. Grace Hopper', facultyCount: 18, studentCount: 320 },
    { id: 3, name: 'Electronics & Communication', hod: 'Dr. Claude Shannon', facultyCount: 21, studentCount: 380 },
    { id: 4, name: 'Mechanical Engineering', hod: 'Dr. Nikola Tesla', facultyCount: 15, studentCount: 290 },
  ]);
  const [form, setForm] = useState({ name: '', hod: '', facultyCount: 0, studentCount: 0 });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 600));
    setDepartments(prev => [...prev, { ...form, id: Date.now() }]);
    setForm({ name: '', hod: '', facultyCount: 0, studentCount: 0 });
    setShowModal(false);
    setSaving(false);
  };

  const handleDelete = (id: number) => {
    setDepartments(prev => prev.filter(d => d.id !== id));
  };

  const filtered = departments.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.hod.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Building2 className="h-8 w-8 text-blue-600" />
            Departments
          </h1>
          <p className="text-gray-500 mt-1">Manage academic departments and Head of Departments (HODs).</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Department
        </button>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-14rem)]">
        <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a] flex items-center justify-between">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search departments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <span className="text-sm text-gray-500">{filtered.length} department{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.length === 0 ? (
              <div className="col-span-full text-center py-16 text-gray-500">
                <Building2 className="h-10 w-10 mx-auto mb-2 text-gray-300" />
                <p>No departments found.</p>
              </div>
            ) : (
              filtered.map((dept, index) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  key={dept.id}
                  className="group rounded-xl border border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a] p-5 hover:shadow-md transition-all"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold text-lg">
                      {dept.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleDelete(dept.id)}
                        className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-md transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1 leading-snug">{dept.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5" />
                    HOD: <span className="font-medium text-gray-700 dark:text-gray-300">{dept.hod}</span>
                  </p>

                  <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-800 text-sm">
                    <div className="flex-1">
                      <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Faculty</p>
                      <p className="font-bold text-gray-900 dark:text-white">{dept.facultyCount}</p>
                    </div>
                    <div className="w-px h-8 bg-gray-200 dark:bg-gray-800"></div>
                    <div className="flex-1">
                      <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Students</p>
                      <p className="font-bold text-gray-900 dark:text-white">{dept.studentCount}</p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Add Department Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-lg border border-gray-200 dark:border-gray-800 overflow-hidden"
            >
              <div className="p-4 border-b border-gray-100 dark:border-white/5 flex items-center justify-between bg-blue-50 dark:bg-blue-500/10">
                <h2 className="text-xl font-bold text-blue-900 dark:text-blue-200 flex items-center gap-2">
                  <Building2 className="h-5 w-5" /> Add New Department
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-blue-200/50 dark:hover:bg-blue-500/20 rounded-full transition-colors text-blue-700 dark:text-blue-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleAdd} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Department Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Artificial Intelligence & Data Science"
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Head of Department (HOD) *</label>
                  <input
                    required
                    value={form.hod}
                    onChange={e => setForm({ ...form, hod: e.target.value })}
                    placeholder="e.g. Dr. Ada Lovelace"
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Faculty Count</label>
                    <input
                      type="number"
                      min={0}
                      value={form.facultyCount}
                      onChange={e => setForm({ ...form, facultyCount: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Student Count</label>
                    <input
                      type="number"
                      min={0}
                      value={form.studentCount}
                      onChange={e => setForm({ ...form, studentCount: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-gray-100 dark:bg-white/10 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                  >
                    {saving ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Adding...</>
                    ) : (
                      <><Plus className="h-4 w-4" /> Add Department</>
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
