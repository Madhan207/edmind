'use client';

import { useState } from 'react';
import { CalendarCheck, CheckCircle2, AlertTriangle, Calendar, Info, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StudentAttendance() {
  // Mock data representing standard student ERP attendance records
  const subjects = [
    { code: 'CS201', name: 'Data Structures & Algorithms', attended: 36, total: 40, pct: 90, color: 'blue' },
    { code: 'CS202', name: 'Database Management Systems', attended: 32, total: 38, pct: 84, color: 'emerald' },
    { code: 'CS203', name: 'Operating Systems', attended: 26, total: 36, pct: 72, color: 'amber' }, // Low attendance!
    { code: 'CS301', name: 'Artificial Intelligence', attended: 28, total: 30, pct: 93, color: 'purple' },
  ];

  const recentAbsents = [
    { date: 'July 15, 2026', subject: 'Operating Systems', time: '10:00 AM - 11:30 AM', reason: 'Unexcused' },
    { date: 'June 28, 2026', subject: 'Database Management Systems', time: '02:00 PM - 03:30 PM', reason: 'Medical Leave' },
  ];

  const overallAttended = subjects.reduce((sum, s) => sum + s.attended, 0);
  const overallTotal = subjects.reduce((sum, s) => sum + s.total, 0);
  const overallPct = Math.round((overallAttended / overallTotal) * 100);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <CalendarCheck className="h-8 w-8 text-blue-600" /> Attendance Records
        </h1>
        <p className="text-gray-500 mt-1">Monitor your class presence rate, track leave requests, and see alerts.</p>
      </div>

      {/* Main KPI and Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex flex-col justify-between items-center text-center">
          <h3 className="font-semibold text-gray-500 text-sm">Overall Attendance</h3>
          
          <div className="relative h-32 w-32 flex items-center justify-center my-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="50" className="stroke-gray-100 dark:stroke-white/5 fill-none" strokeWidth="10" />
              <circle cx="64" cy="64" r="50" 
                className={`fill-none stroke-blue-600 transition-all duration-1000`}
                strokeWidth="10" 
                strokeDasharray="314"
                strokeDashoffset={314 - (314 * overallPct) / 100}
              />
            </svg>
            <div className="absolute text-2xl font-bold text-gray-900 dark:text-white">{overallPct}%</div>
          </div>

          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${overallPct >= 75 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {overallPct >= 75 ? 'Safe Standing' : 'Below Attendance Criteria'}
          </span>
        </div>

        <div className="md:col-span-2 rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-1.5"><Info className="h-4 w-4 text-blue-500" /> Attendance Criteria Policy</h3>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              University regulations require students to maintain a minimum of **75% attendance** in each subject to qualify for final semester examinations. 
              Absences should be backed by medical certificates or official permission letters submitted to the department head.
            </p>
          </div>
          {overallPct < 85 && (
            <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-500/5 border border-amber-100 dark:border-amber-500/20 rounded-xl flex gap-3 text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-5 w-5 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider">Attendance Warning</p>
                <p className="text-xs mt-0.5">Your Operating Systems attendance is currently at **72%**. You need to attend the next 3 classes to cross the 75% safe mark.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Subject Wise Cards */}
      <h3 className="font-bold text-gray-900 dark:text-white text-lg">Subject Breakdown</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {subjects.map((sub, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={sub.code}
            className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm space-y-4"
          >
            <div>
              <span className="text-xs text-gray-400 font-mono font-medium">{sub.code}</span>
              <h4 className="font-bold text-gray-900 dark:text-white leading-tight line-clamp-1 mt-0.5">{sub.name}</h4>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-500">{sub.attended}/{sub.total} Classes</span>
                <span className={sub.pct >= 75 ? 'text-emerald-600' : 'text-amber-500'}>{sub.pct}%</span>
              </div>
              <div className="h-2 w-full bg-gray-50 dark:bg-white/5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${sub.pct >= 75 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  style={{ width: `${sub.pct}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Absents List */}
      <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a]">
          <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2"><Calendar className="h-4 w-4 text-rose-500" /> Recent Absences</h3>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-white/5">
          {recentAbsents.map((abs, i) => (
            <div key={i} className="p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2 hover:bg-gray-50/50 dark:hover:bg-white/[0.01] transition-colors">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{abs.subject}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {abs.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {abs.time}</span>
                </div>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-md w-fit ${
                abs.reason === 'Unexcused' ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/10' : 'bg-blue-50 text-blue-600 dark:bg-blue-500/10'
              }`}>
                {abs.reason}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
