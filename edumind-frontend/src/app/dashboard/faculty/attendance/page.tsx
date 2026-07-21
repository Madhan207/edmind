'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, CalendarCheck, Search, Users, AlertTriangle, CheckCircle, X, Award } from 'lucide-react';
import { motion } from 'framer-motion';

interface Student {
  _id: string;
  name: string;
  email: string;
  department?: string;
  cgpa: number;
  attendance: number;
}

export default function FacultyAttendancePage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/users/students');
      setStudents(res.data || []);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAttendance = async (studentId: string, currentVal: number, direction: 'up' | 'down') => {
    let newVal = direction === 'up' ? currentVal + 1 : currentVal - 1;
    if (newVal > 100) newVal = 100;
    if (newVal < 0) newVal = 0;

    try {
      setUpdatingId(studentId);
      await api.put(`/users/students/${studentId}/academic`, { attendance: newVal });
      
      // Update local state
      setStudents(prev => prev.map(s => s._id === studentId ? { ...s, attendance: newVal } : s));
    } catch (error) {
      console.error('Error updating attendance:', error);
      alert('Failed to update attendance');
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getAverageAttendance = () => {
    if (students.length === 0) return 0;
    const total = students.reduce((sum, s) => sum + (s.attendance || 0), 0);
    return Math.round(total / students.length);
  };

  const getBelowThresholdCount = () => {
    return students.filter(s => (s.attendance || 0) < 75).length;
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <CalendarCheck className="h-8 w-8 text-indigo-600" />
            Class Attendance Tracker
          </h1>
          <p className="text-gray-500 mt-1">Review student attendance percentages, monitor low attendance warnings, and update attendance logs.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 rounded-xl">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Students</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : students.length}
            </h3>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-xl">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Avg. Attendance Rate</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : `${getAverageAttendance()}%`}
            </h3>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-50 dark:bg-rose-500/10 text-rose-600 rounded-xl">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Critical Attendance (&lt;75%)</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : getBelowThresholdCount()}
            </h3>
          </div>
        </div>
      </div>

      {/* Search Filter */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search student by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              <CalendarCheck className="h-12 w-12 mx-auto text-slate-300 mb-3" />
              <h3 className="font-semibold text-slate-700 dark:text-slate-300">No Students Found</h3>
              <p className="text-sm text-slate-400 mt-1">Make sure you have students registered in your department.</p>
            </div>
          ) : (
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4 font-semibold">Student</th>
                  <th className="px-6 py-4 font-semibold">Department</th>
                  <th className="px-6 py-4 font-semibold text-center">Attendance %</th>
                  <th className="px-6 py-4 font-semibold text-center">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {filteredStudents.map((student) => {
                  const isCrit = student.attendance < 75;
                  
                  return (
                    <tr key={student._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900 dark:text-white">{student.name}</div>
                        <div className="text-xs text-slate-400">{student.email}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                        {student.department || 'Unassigned'}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`text-base font-bold ${
                            student.attendance >= 85 ? 'text-emerald-600' :
                            student.attendance >= 75 ? 'text-indigo-600' : 'text-rose-600'
                          }`}>
                            {student.attendance}%
                          </span>
                          
                          {/* Mini Progress Bar */}
                          <div className="w-24 bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-300 ${
                                student.attendance >= 85 ? 'bg-emerald-500' :
                                student.attendance >= 75 ? 'bg-indigo-500' : 'bg-rose-500'
                              }`} 
                              style={{ width: `${student.attendance}%` }} 
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {isCrit ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-600 border border-rose-100 dark:border-rose-500/20">
                            <AlertTriangle className="h-3 w-3" /> Critical
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 border border-emerald-100 dark:border-emerald-500/20">
                            <CheckCircle className="h-3 w-3" /> Good
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            disabled={updatingId === student._id}
                            onClick={() => handleUpdateAttendance(student._id, student.attendance, 'down')}
                            className="px-2.5 py-1 bg-rose-50 hover:bg-rose-600 hover:text-white dark:bg-rose-500/10 text-rose-600 dark:hover:bg-rose-600 rounded-lg text-xs font-bold transition-all disabled:opacity-50"
                          >
                            Mark Absent (-1%)
                          </button>
                          <button
                            disabled={updatingId === student._id}
                            onClick={() => handleUpdateAttendance(student._id, student.attendance, 'up')}
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-600 hover:text-white dark:bg-emerald-500/10 text-emerald-600 dark:hover:bg-emerald-600 rounded-lg text-xs font-bold transition-all disabled:opacity-50"
                          >
                            Mark Present (+1%)
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
      
    </div>
  );
}
