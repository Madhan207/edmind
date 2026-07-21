'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Bell, Send, Users, GraduationCap, User, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Notification {
  _id: string;
  title: string;
  message: string;
  audience: string;
  type: string;
  createdAt: string;
}

export default function AdminNotificationsPage() {
  const [showCompose, setShowCompose] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', audience: 'All' });
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await api.get('/notifications');
      setNotifications(res.data);
    } catch (error) {
      console.error('Failed to fetch notifications', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.post('/notifications', form);
      setSent(true);
      fetchNotifications();
      setTimeout(() => { setSent(false); setShowCompose(false); setForm({ title: '', message: '', audience: 'All' }); }, 1500);
    } catch (error) {
      console.error(error);
      alert('Failed to send notification');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Bell className="h-8 w-8 text-orange-500" /> Notifications
          </h1>
          <p className="text-gray-500 mt-1">Broadcast announcements to students or faculty.</p>
        </div>
        <button onClick={() => setShowCompose(true)} className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-orange-600 transition-colors">
          <Send className="h-4 w-4" /> Compose Notification
        </button>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="flex h-32 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center p-8 text-gray-500">No notifications found.</div>
        ) : notifications.map((n) => (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={n._id}
            className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-start gap-4">
            <div className={`p-2.5 rounded-xl flex-shrink-0 ${n.type === 'success' ? 'bg-emerald-50 text-emerald-600' : n.type === 'warning' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
              <Bell className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">{n.title}</h3>
                <span className="text-xs text-gray-400 flex-shrink-0">{new Date(n.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{n.message}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-gray-500 bg-gray-100 dark:bg-white/10 px-2 py-0.5 rounded-full">
                {n.audience === 'All' ? <Users className="h-3 w-3" /> : n.audience === 'Students' ? <User className="h-3 w-3" /> : <GraduationCap className="h-3 w-3" />}
                {n.audience}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showCompose && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-orange-50 dark:bg-orange-500/10 flex items-center justify-between">
                <h2 className="text-xl font-bold text-orange-900 dark:text-orange-200 flex items-center gap-2"><Bell className="h-5 w-5" /> Compose Notification</h2>
                <button onClick={() => setShowCompose(false)} className="p-2 hover:bg-orange-200/50 rounded-full text-orange-700">✕</button>
              </div>
              {sent ? (
                <div className="p-12 flex flex-col items-center justify-center gap-4 text-emerald-600">
                  <CheckCircle className="h-16 w-16" />
                  <p className="text-xl font-bold">Notification Sent!</p>
                </div>
              ) : (
                <form onSubmit={handleSend} className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Audience</label>
                    <div className="flex gap-3">
                      {['All', 'Students', 'Faculty'].map(a => (
                        <button type="button" key={a} onClick={() => setForm({...form, audience: a})}
                          className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${form.audience === a ? 'bg-orange-500 text-white border-orange-500' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50'}`}>
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Title *</label>
                    <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Notification title..."
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-orange-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Message *</label>
                    <textarea required rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Your message..."
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 resize-none" />
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setShowCompose(false)} className="px-4 py-2 bg-gray-100 dark:bg-white/10 rounded-lg text-sm font-medium">Cancel</button>
                    <button type="submit" disabled={sending} className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 disabled:opacity-50">
                      {sending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</> : <><Send className="h-4 w-4" /> Send</>}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
