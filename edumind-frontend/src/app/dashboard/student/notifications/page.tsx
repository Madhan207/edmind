'use client';

import { useState, useEffect } from 'react';
import api from '../../../../lib/axios';
import { Bell, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Notification {
  _id: string;
  title: string;
  message: string;
  audience: string;
  type: string;
  createdAt: string;
}

export default function StudentNotificationsPage() {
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

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Bell className="h-8 w-8 text-indigo-500" /> Notifications
          </h1>
          <p className="text-gray-500 mt-1">Stay updated with the latest announcements.</p>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="flex h-32 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center p-8 text-gray-500">No notifications found.</div>
        ) : notifications.map((n) => (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={n._id}
            className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm flex items-start gap-4">
            <div className={`p-2.5 rounded-xl flex-shrink-0 ${n.type === 'success' ? 'bg-emerald-50 text-emerald-600' : n.type === 'warning' ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'}`}>
              <Bell className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">{n.title}</h3>
                <span className="text-xs text-gray-400 flex-shrink-0">{new Date(n.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{n.message}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
