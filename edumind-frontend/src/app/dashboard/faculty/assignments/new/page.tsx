'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../../../lib/axios';
import { motion } from 'framer-motion';
import { FileText, Save, ArrowLeft, Loader2, Info } from 'lucide-react';
import Link from 'next/link';

export default function CreateAssignmentPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    department: '',
    semester: 1,
    difficulty: 'Medium',
    maxMarks: 100,
    dueDate: '',
    description: '',
    rubric: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/assignments', formData);
      router.push('/dashboard/faculty/assignments');
    } catch (error) {
      console.error(error);
      alert('Failed to create assignment');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/faculty/assignments" className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-lg transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
              <FileText className="h-8 w-8 text-blue-600" />
              Create Assignment
            </h1>
            <p className="text-gray-500 mt-1">Configure advanced AI grading rubrics and details.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Core Info */}
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-2">
             Core Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-2">Assignment Title *</label>
              <input 
                required
                type="text" 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500" 
                placeholder="e.g. Implement Binary Search Tree"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Subject *</label>
              <input 
                required
                type="text" 
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500" 
                placeholder="e.g. Data Structures"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Department</label>
              <select 
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Difficulty</label>
              <select 
                value={formData.difficulty}
                onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Due Date *</label>
              <input 
                required
                type="datetime-local" 
                value={formData.dueDate}
                onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500" 
              />
            </div>
          </div>
        </div>

        {/* AI Evaluation Config */}
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-2">
             AI Evaluation Configuration
          </h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Maximum Marks</label>
              <input 
                type="number" 
                value={formData.maxMarks}
                onChange={(e) => setFormData({...formData, maxMarks: Number(e.target.value)})}
                className="w-full md:w-1/3 px-4 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500" 
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Full Description / Prompt *</label>
              <textarea 
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none" 
                placeholder="Write the complete assignment description, constraints, and requirements here..."
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2">
                Custom Grading Rubric 
                <div className="group relative cursor-help">
                  <Info className="h-4 w-4 text-gray-400" />
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-64 p-2 bg-gray-900 text-white text-xs rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    The AI will strictly follow this rubric when evaluating grammar, logic, structure, etc.
                  </div>
                </div>
              </label>
              <textarea 
                rows={4}
                value={formData.rubric}
                onChange={(e) => setFormData({...formData, rubric: e.target.value})}
                className="w-full px-4 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none font-mono text-sm" 
                placeholder="- 20% Formatting&#10;- 30% Logic&#10;- 50% Accuracy..."
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button 
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-sm shadow-blue-500/20 hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
            Publish Assignment
          </button>
        </div>

      </form>
    </div>
  );
}
