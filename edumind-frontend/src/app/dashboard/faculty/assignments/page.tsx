'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Loader2, Plus, FileText, Calendar, MoreVertical, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Assignment {
  _id: string;
  title: string;
  description: string;
  subject?: string;
  department?: string;
  semester?: number;
  difficulty?: string;
  maxMarks?: number;
  dueDate: string;
  createdAt: string;
}

export default function FacultyAssignmentsList() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const res = await api.get('/assignments');
      // For now we fetch all, but normally this should be filtered by createdBy
      setAssignments(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <FileText className="h-8 w-8 text-blue-600" />
            Assignment Management
          </h1>
          <p className="text-gray-500 mt-1">Manage your active assignments and create new ones.</p>
        </div>
        <Link 
          href="/dashboard/faculty/assignments/new"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Create Assignment
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : assignments.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500 bg-gray-50 dark:bg-white/5 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
            No assignments created yet. Click "Create Assignment" to get started.
          </div>
        ) : (
          assignments.map((assignment, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={assignment._id}
              className="group rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm hover:shadow-md transition-all flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white leading-tight mb-1">{assignment.title}</h3>
                  <p className="text-xs text-blue-600 bg-blue-50 dark:bg-blue-500/10 px-2 py-1 rounded-md w-fit font-medium">
                    {assignment.subject || 'General Subject'}
                  </p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <p className="text-sm text-gray-500 line-clamp-3 mb-6 flex-1">
                {assignment.description}
              </p>
              
              <div className="pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> 
                  Due {new Date(assignment.dueDate).toLocaleDateString()}
                </span>
                <span className="font-medium">
                  {assignment.maxMarks || 100} Marks
                </span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
