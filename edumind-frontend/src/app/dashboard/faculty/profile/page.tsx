'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../../../context/AuthContext';
import { Loader2, User, Mail, Shield, Building2, Save, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FacultyProfilePage() {
  const { user, token, login } = useAuth();
  
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setRole(user.role || '');
      setDepartment((user as any).department || 'Computer Science & Engineering');
    }
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !token) return;

    setSaving(true);
    setSuccess(false);

    try {
      // Simulate API response delay
      await new Promise(resolve => setTimeout(resolve, 800));

      const updatedUser = {
        ...user,
        name,
        department
      };

      // Call login to sync state back to AuthContext and sessionStorage
      login(updatedUser, token);
      
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <User className="h-8 w-8 text-indigo-600" />
          My Profile Settings
        </h1>
        <p className="text-gray-500 mt-1">Manage your academic profile credentials, department affiliations, and configurations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Card: Summary */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm flex flex-col items-center text-center justify-center">
          <div className="h-24 w-24 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-full flex items-center justify-center text-3xl font-bold shadow-lg shadow-indigo-500/20 mb-4">
            {name.split(' ').map(n => n[0]).join('')}
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{name}</h2>
          <p className="text-xs font-semibold px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 rounded-full border border-indigo-100 dark:border-indigo-500/20 mt-2 uppercase tracking-wide">
            {role} Account
          </p>
          <div className="mt-6 w-full border-t border-slate-100 dark:border-slate-800 pt-6 text-left space-y-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Mail className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="truncate">{email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Building2 className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="truncate">{department}</span>
            </div>
          </div>
        </div>

        {/* Right Card: Editor Form */}
        <div className="md:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Personal & Departmental Info</h2>
          
          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label className="text-sm font-semibold mb-1.5 block text-slate-700 dark:text-slate-300">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                  placeholder="e.g. Dr. Jane Doe"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold mb-1.5 block text-slate-700 dark:text-slate-300">Department</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                <input
                  required
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                  placeholder="e.g. Department of AI & ML"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold mb-1.5 block text-slate-400">Email Address (Read-only)</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-300" />
                  <input
                    disabled
                    type="email"
                    value={email}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-400 outline-none cursor-not-allowed"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold mb-1.5 block text-slate-400">Role Privilege (Read-only)</label>
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-300" />
                  <input
                    disabled
                    type="text"
                    value={role}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-400 outline-none cursor-not-allowed capitalize"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                {success && (
                  <span className="flex items-center gap-1.5 text-emerald-600 font-semibold text-sm">
                    <CheckCircle className="h-4 w-4" /> Profile updated successfully!
                  </span>
                )}
              </div>
              
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md transition-all disabled:opacity-50"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Changes
              </button>
            </div>
          </form>
        </div>

      </div>

    </div>
  );
}
