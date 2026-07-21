'use client';

import { useState } from 'react';
import api from '../../../../lib/axios';
import { 
  BookMarked, Sparkles, Loader2, Send, 
  CheckCircle2, Plus, Trash2, Calendar, Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Task {
  id: number;
  text: string;
  done: boolean;
}

export default function StudyPlanner() {
  const [topic, setTopic] = useState('Dynamic Programming');
  const [days, setDays] = useState(5);
  const [generating, setGenerating] = useState(false);
  const [roadmap, setRoadmap] = useState<string>('');
  
  // Custom quick checklist
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Review Knapsack Problem logic', done: false },
    { id: 2, text: 'Practice 3 medium Leetcode DP questions', done: true },
    { id: 3, text: 'Solve OS Semaphore synchronization tasks', done: false }
  ]);
  const [newTaskText, setNewTaskText] = useState('');

  const generatePlan = async () => {
    setGenerating(true);
    setRoadmap('');
    try {
      const prompt = `Generate a structured, day-by-day Study Plan/Roadmap for a university student to learn the topic: "${topic}" in exactly ${days} days.
Make it detailed, listing specific daily sub-topics, study references, and coding practice goals.
Format the output beautifully in clean markdown format. Use bullet points and headers.`;

      const res = await api.post('/ai/chat', { prompt });
      setRoadmap(res.data.text);
    } catch (e) {
      console.error(e);
      setRoadmap('Error generating study roadmap. Please make sure Gemini API Key is configured.');
    } finally {
      setGenerating(false);
    }
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), text: newTaskText, done: false }]);
    setNewTaskText('');
  };

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <BookMarked className="h-8 w-8 text-blue-600" /> AI Study Planner
        </h1>
        <p className="text-gray-500 mt-1">Input any academic topic and generate a customized day-by-day learning roadmap using Gemini AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Generator Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="h-5 w-5 text-blue-500" /> 
              Generate Roadmap
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1.5">Study Topic / Syllabus Unit</label>
                <input 
                  type="text" 
                  value={topic}
                  onChange={e => setTopic(e.target.value)}
                  placeholder="e.g. Dynamic Programming, Semaphores..."
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Preparation Days</label>
                <input 
                  type="number" 
                  min={1} 
                  max={30}
                  value={days}
                  onChange={e => setDays(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button 
              onClick={generatePlan}
              disabled={generating || !topic.trim()}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {generating ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Generate Customized Study Plan'}
            </button>
          </div>

          {/* Roadmap Display */}
          {roadmap && (
            <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5 text-lg">
                <Target className="h-5 w-5 text-blue-600" />
                Custom Roadmap: {topic} ({days} Days)
              </h3>
              <div className="prose prose-sm dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                {roadmap}
              </div>
            </div>
          )}
        </div>

        {/* Action / Daily checklist */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-blue-500" />
              Study Checklist
            </h3>

            <form onSubmit={handleAddTask} className="flex gap-2">
              <input 
                type="text"
                placeholder="Add checklist item..."
                value={newTaskText}
                onChange={e => setNewTaskText(e.target.value)}
                className="flex-1 px-3 py-1.5 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-xs"
              />
              <button 
                type="submit"
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </form>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {tasks.map(t => (
                <div key={t.id} className="flex items-center justify-between gap-2 p-2 border border-gray-50 dark:border-white/5 bg-gray-50/30 dark:bg-white/[0.01] rounded-lg">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleTask(t.id)}
                      className={`h-4 w-4 rounded border flex items-center justify-center transition-colors ${
                        t.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 dark:border-gray-700'
                      }`}
                    >
                      {t.done && <CheckCircle2 className="h-3 w-3 stroke-[3]" />}
                    </button>
                    <span className={`text-xs ${t.done ? 'line-through text-gray-400' : 'text-gray-700 dark:text-gray-300'}`}>{t.text}</span>
                  </div>
                  <button 
                    onClick={() => deleteTask(t.id)}
                    className="p-1 hover:bg-rose-50 rounded-md text-gray-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
