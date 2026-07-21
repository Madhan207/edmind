'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BookOpen, LayoutDashboard, MessageSquare, FileText, Code, Briefcase, 
  LogOut, User, Users, GraduationCap, Building2, Library, ClipboardList,
  BrainCircuit, BarChart3, LineChart, Bell, Settings, FileSpreadsheet,
  CalendarCheck, Megaphone, UploadCloud, TrendingUp, Award, BookMarked,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const getNavItems = () => {
    if (!user) return [];

    if (user.role === 'admin') {
      return [
        { name: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
        { name: 'Students', href: '/dashboard/admin/students', icon: Users },
        { name: 'Faculty', href: '/dashboard/admin/faculty', icon: GraduationCap },
        { name: 'Departments', href: '/dashboard/admin/departments', icon: Building2 },
        { name: 'Courses', href: '/dashboard/admin/courses', icon: Library },
        { name: 'Subjects', href: '/dashboard/admin/subjects', icon: BookOpen },
        { name: 'Assignments', href: '/dashboard/admin/assignments', icon: ClipboardList },
        { name: 'AI Evaluation', href: '/dashboard/admin/ai-evaluation', icon: BrainCircuit },
        { name: 'Results', href: '/dashboard/admin/results', icon: FileSpreadsheet },
        { name: 'Analytics', href: '/dashboard/admin/analytics', icon: LineChart },
        { name: 'Notifications', href: '/dashboard/admin/notifications', icon: Bell, badge: 3 },
        { name: 'Settings', href: '/dashboard/admin/settings', icon: Settings },
      ];
    } else if (user.role === 'faculty') {
      return [
        { name: 'Dashboard', href: '/dashboard/faculty', icon: LayoutDashboard },
        { name: 'Students', href: '/dashboard/faculty/students', icon: Users },
        { name: 'Assignments', href: '/dashboard/faculty/assignments', icon: ClipboardList },
        { name: 'Create Assignment', href: '/dashboard/faculty/assignments/new', icon: UploadCloud },
        { name: 'AI Evaluation', href: '/dashboard/faculty/ai-evaluation', icon: BrainCircuit, badge: 12 },
        { name: 'Results', href: '/dashboard/faculty/results', icon: FileSpreadsheet },
        { name: 'Attendance', href: '/dashboard/faculty/attendance', icon: CalendarCheck },
        { name: 'Announcements', href: '/dashboard/faculty/announcements', icon: Megaphone },
        { name: 'Messages', href: '/dashboard/faculty/messages', icon: MessageSquare },
        { name: 'Profile', href: '/dashboard/faculty/profile', icon: User },
      ];
    } else {
      // Student
      return [
        { name: 'Dashboard', href: '/dashboard/student', icon: LayoutDashboard },
        { name: 'Assignments', href: '/dashboard/student/assignments', icon: ClipboardList, badge: 3 },
        { name: 'Document Assistant', href: '/dashboard/student/pdf-assistant', icon: Library },
        { name: 'AI Tutor', href: '/dashboard/student/ai-teacher', icon: BrainCircuit },
        { name: 'Coding Compiler', href: '/dashboard/student/coding', icon: Code },
        { name: 'Results', href: '/dashboard/student/results', icon: FileSpreadsheet },
        { name: 'Performance', href: '/dashboard/student/performance', icon: TrendingUp },
        { name: 'Attendance', href: '/dashboard/student/attendance', icon: CalendarCheck },
        { name: 'Certificates', href: '/dashboard/student/certificates', icon: Award },
        { name: 'Resume Builder', href: '/dashboard/student/resume', icon: FileText },
        { name: 'Placement Prep', href: '/dashboard/student/career', icon: Briefcase },
        { name: 'Study Planner', href: '/dashboard/student/planner', icon: BookMarked },
        { name: 'Notifications', href: '/dashboard/student/notifications', icon: Bell },
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <motion.div 
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      className="flex h-screen flex-col border-r border-slate-200 dark:border-white/5 bg-white dark:bg-[#0F172A] flex-shrink-0 z-30 relative transition-all duration-300"
    >
      {/* Collapse Toggle */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-full p-1 text-slate-500 hover:text-primary z-40 shadow-sm"
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>

      <div className={cn("flex items-center mt-6 mb-8 transition-all duration-300", collapsed ? "justify-center px-0" : "px-6")}>
        <div className="h-10 w-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 flex-shrink-0">
          <BookOpen className="h-6 w-6 text-white" />
        </div>
        {!collapsed && (
          <h2 className="text-xl font-heading font-bold ml-3 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary whitespace-nowrap">
            EduMind AI
          </h2>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 scrollbar-hide">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== `/dashboard/${user?.role}`);
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group relative flex items-center rounded-xl py-2.5 transition-all duration-200",
                collapsed ? "justify-center px-0" : "px-3 gap-3",
                isActive 
                  ? "bg-primary text-white shadow-md shadow-primary/20" 
                  : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white"
              )}
              title={collapsed ? item.name : undefined}
            >
              {isActive && !collapsed && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-primary"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={{ zIndex: -1 }}
                />
              )}
              <item.icon className={cn(
                "h-5 w-5 flex-shrink-0 transition-colors", 
                isActive ? "text-white" : "text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200"
              )} />
              
              {!collapsed && (
                <span className="text-sm font-medium whitespace-nowrap z-10">{item.name}</span>
              )}

              {/* Badge */}
              {!collapsed && item.badge && (
                <span className={cn(
                  "ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full z-10",
                  isActive ? "bg-white/20 text-white" : "bg-danger/10 text-danger"
                )}>
                  {item.badge}
                </span>
              )}
              {collapsed && item.badge && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-danger border-2 border-white dark:border-[#0F172A]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile Section */}
      <div className="p-4 border-t border-slate-200 dark:border-white/5">
        <button
          onClick={logout}
          className={cn(
            "flex items-center w-full rounded-xl py-2.5 text-sm font-medium text-danger transition-colors hover:bg-danger/10",
            collapsed ? "justify-center px-0" : "px-3 gap-3"
          )}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span className="whitespace-nowrap">Sign out</span>}
        </button>
      </div>
    </motion.div>
  );
}
