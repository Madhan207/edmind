'use client';

import { useState, useEffect } from 'react';
import { Loader2, Megaphone, Plus, Trash2, Tag, Calendar, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Announcement {
  id: string;
  title: string;
  content: string;
  tag: 'General' | 'Exam' | 'Assignment' | 'Holiday';
  priority: 'High' | 'Medium' | 'Low';
  date: string;
}

const defaultAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Midterm Examination Schedule Released',
    content: 'The midterm examinations for Semester 3 will begin from August 10, 2026. Detailed seating arrangements and slot timings are uploaded on the academic portal. Please ensure 75% attendance to qualify.',
    tag: 'Exam',
    priority: 'High',
    date: new Date('2026-07-20').toLocaleDateString()
  },
  {
    id: 'ann-2',
    title: 'AI Lab Assignment Submission Deadline Extended',
    content: 'Based on students requests, the deadline for AI Lab Project 2 (Neural Network Implementation) has been extended to July 28, 2026. The automatic AI grading is open for preview. Late submissions will attract a 10% penalty.',
    tag: 'Assignment',
    priority: 'Medium',
    date: new Date('2026-07-19').toLocaleDateString()
  },
  {
    id: 'ann-3',
    title: 'Guest Lecture on LLMs in Industry',
    content: 'We are organizing an expert guest lecture by a Senior AI Engineer on "Industrial Deployment of Large Language Models" this Friday at 2:00 PM in Seminar Hall 2. Attendance is mandatory for all Final Year computer engineering students.',
    tag: 'General',
    priority: 'Low',
    date: new Date('2026-07-18').toLocaleDateString()
  }
];

export default function FacultyAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState<'General' | 'Exam' | 'Assignment' | 'Holiday'>('General');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    // Load announcements from localStorage
    const saved = localStorage.getItem('edumind_announcements');
    if (saved) {
      try {
        setAnnouncements(JSON.parse(saved));
      } catch (e) {
        setAnnouncements(defaultAnnouncements);
      }
    } else {
      setAnnouncements(defaultAnnouncements);
      localStorage.setItem('edumind_announcements', JSON.stringify(defaultAnnouncements));
    }
    setLoading(false);
  }, []);

  const saveAnnouncements = (newAnnouncements: Announcement[]) => {
    setAnnouncements(newAnnouncements);
    localStorage.setItem('edumind_announcements', JSON.stringify(newAnnouncements));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title,
      content,
      tag,
      priority,
      date: new Date().toLocaleDateString()
    };

    const updated = [newAnn, ...announcements];
    saveAnnouncements(updated);

    // Reset Form
    setTitle('');
    setContent('');
    setTag('General');
    setPriority('Medium');
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    const updated = announcements.filter(a => a.id !== id);
    saveAnnouncements(updated);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Megaphone className="h-8 w-8 text-rose-600" />
            Class Announcements Board
          </h1>
          <p className="text-gray-500 mt-1">Broadcast notifications, syllabus modifications, or examination calendars to your students.</p>
        </div>
        
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-semibold shadow-sm transition-all"
        >
          <Plus className="h-5 w-5" />
          {showAddForm ? 'View Announcements' : 'Post Announcement'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <div key="loading" className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
          </div>
        ) : showAddForm ? (
          /* Posting Form */
          <motion.div
            key="postForm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-rose-600" />
              Compose Broadcast Message
            </h2>
            <form onSubmit={handleCreate} className="space-y-5">
              <div>
                <label className="text-sm font-semibold mb-1.5 block text-slate-700 dark:text-slate-300">Announcement Title</label>
                <input
                  required
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all outline-none"
                  placeholder="e.g. Schedule for Next AI Lab Session"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold mb-1.5 block text-slate-700 dark:text-slate-300">Category Tag</label>
                  <select
                    value={tag}
                    onChange={(e) => setTag(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all outline-none"
                  >
                    <option value="General">General</option>
                    <option value="Exam">Exam</option>
                    <option value="Assignment">Assignment</option>
                    <option value="Holiday">Holiday</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1.5 block text-slate-700 dark:text-slate-300">Urgency Level</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold mb-1.5 block text-slate-700 dark:text-slate-300">Message / Content</label>
                <textarea
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all outline-none resize-none"
                  placeholder="Provide details about the announcement..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Megaphone className="h-5 w-5" />
                Publish Announcement
              </button>
            </form>
          </motion.div>
        ) : (
          /* List View */
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 gap-6 max-w-4xl mx-auto"
          >
            {announcements.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <Megaphone className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">No Announcements Posted</h3>
                <p className="text-slate-400 text-sm mt-1">Broadcast important information to your students now.</p>
              </div>
            ) : (
              announcements.map((a, i) => {
                const priorityStyles = {
                  High: 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 border border-rose-100 dark:border-rose-500/20',
                  Medium: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 border border-amber-100 dark:border-amber-500/20',
                  Low: 'bg-slate-50 dark:bg-slate-800 text-slate-500 border border-slate-100 dark:border-slate-800'
                };

                const tagStyles = {
                  Exam: 'bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300',
                  Assignment: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300',
                  Holiday: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300',
                  General: 'bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300'
                };

                return (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }}
                    className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col md:flex-row items-start justify-between gap-6"
                  >
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${tagStyles[a.tag] || tagStyles.General} flex items-center gap-1`}>
                          <Tag className="h-3 w-3" />
                          {a.tag}
                        </span>
                        
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${priorityStyles[a.priority] || priorityStyles.Low}`}>
                          {a.priority} Urgency
                        </span>

                        <span className="text-xs text-slate-400 flex items-center gap-1.5 ml-auto md:ml-0">
                          <Calendar className="h-3.5 w-3.5" />
                          {a.date}
                        </span>
                      </div>

                      <h2 className="text-xl font-bold text-slate-900 dark:text-white">{a.title}</h2>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">{a.content}</p>
                    </div>

                    <button
                      onClick={() => handleDelete(a.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all self-end md:self-start"
                      title="Delete Announcement"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </motion.div>
                );
              })
            )}
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
