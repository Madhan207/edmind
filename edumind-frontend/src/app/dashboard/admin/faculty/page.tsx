'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, GraduationCap, Search, Trash2, Edit, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Faculty {
  _id: string;
  name: string;
  email: string;
  department?: string;
  courses?: number;
  lastLogin?: string;
}

export default function AdminFacultyPage() {
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', department: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const res = await api.get('/users/faculty');
      setFaculty(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingFaculty(null);
    setFormData({ name: '', email: '', password: '', department: '' });
    setShowModal(true);
  };

  const openEditModal = (fac: Faculty) => {
    setEditingFaculty(fac);
    setFormData({ name: fac.name, email: fac.email, password: '', department: fac.department || '' });
    setShowModal(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingFaculty) {
        await api.put(`/users/${editingFaculty._id}`, { ...formData, role: 'faculty' });
      } else {
        await api.post('/users', { ...formData, role: 'faculty' });
      }
      setShowModal(false);
      fetchFaculty();
    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to save faculty');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this faculty member?')) return;
    try {
      await api.delete(`/users/${id}`);
      fetchFaculty();
    } catch (error) {
      console.error(error);
      alert('Failed to delete faculty');
    }
  };

  const filteredFaculty = faculty.filter(f => 
    f.name.toLowerCase().includes(search.toLowerCase()) || 
    f.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-orange-600" />
            Faculty Management
          </h1>
          <p className="text-gray-500 mt-1">Monitor and manage educators and instructors</p>
        </div>
        <button onClick={openAddModal} className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-orange-700 transition-colors">
          Add New Faculty
        </button>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden flex flex-col h-[calc(100vh-14rem)]">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a] flex items-center justify-between">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text"
              placeholder="Search faculty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 border border-gray-200 dark:border-gray-800 rounded-lg text-gray-600 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
              Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
            </div>
          ) : (
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-white dark:bg-[#111] sticky top-0 border-b border-gray-100 dark:border-white/5 shadow-sm z-10">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-500">Faculty Info</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Department</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Active Courses</th>
                  <th className="px-6 py-4 font-semibold text-gray-500">Last Login</th>
                  <th className="px-6 py-4 font-semibold text-gray-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                {filteredFaculty.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      No faculty found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredFaculty.map((fac) => (
                    <motion.tr 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      key={fac._id} 
                      className="hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center text-white font-bold shadow-sm">
                            {fac.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">{fac.name}</p>
                            <p className="text-xs text-gray-500">{fac.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                        {fac.department || 'Computer Science'}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium bg-orange-50 dark:bg-orange-500/10 text-orange-600 px-2.5 py-1 rounded-md">
                          {fac.courses || 2} Courses
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 text-xs">
                        {fac.lastLogin ? new Date(fac.lastLogin).toLocaleString() : 'Never'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openEditModal(fac)} className="p-1.5 text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded-md transition-colors">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleDelete(fac._id)}
                            className="p-1.5 text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-md border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-[#111] flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  {editingFaculty ? 'Edit Faculty' : 'Add New Faculty'}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Full Name *</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} 
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-orange-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email *</label>
                  <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} 
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-orange-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Department</label>
                  <input type="text" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} 
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-orange-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">{editingFaculty ? 'New Password (leave blank to keep current)' : 'Password *'}</label>
                  <input required={!editingFaculty} type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} 
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-orange-500" />
                </div>
                
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-white/5">
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-100 dark:bg-white/10 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-orange-700 transition-colors disabled:opacity-50">
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {editingFaculty ? 'Save Changes' : 'Add Faculty'}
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
