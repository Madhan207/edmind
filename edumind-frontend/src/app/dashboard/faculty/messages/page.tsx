'use client';

import { useState, useEffect, useRef } from 'react';
import api from '../../../../lib/axios';
import { Loader2, MessageSquare, Send, User, Search, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Student {
  _id: string;
  name: string;
  email: string;
}

interface Message {
  id: string;
  sender: 'faculty' | 'student';
  text: string;
  timestamp: string;
}

interface ChatHistory {
  [studentId: string]: Message[];
}

const fallbackStudents: Student[] = [
  { _id: 'std-1', name: 'Alex Johnson', email: 'alex.j@student.edu' },
  { _id: 'std-2', name: 'Sarah Chen', email: 's.chen@student.edu' },
  { _id: 'std-3', name: 'Michael Brown', email: 'm.brown@student.edu' }
];

const initialChats: ChatHistory = {
  'std-1': [
    { id: 'm1', sender: 'student', text: 'Hello Professor, I had a question regarding the recent grading on Assignment 1.', timestamp: '10:14 AM' },
    { id: 'm2', sender: 'faculty', text: 'Sure Alex, what is your doubt?', timestamp: '10:30 AM' },
    { id: 'm3', sender: 'student', text: 'I fixed the plagiarism issues highlighted by the AI. Can you re-evaluate it?', timestamp: '10:32 AM' }
  ],
  'std-2': [
    { id: 'm4', sender: 'faculty', text: 'Hi Sarah, excellent work on your machine learning submission.', timestamp: 'Yesterday' },
    { id: 'm5', sender: 'student', text: 'Thank you Professor! Your feedback was very helpful.', timestamp: 'Yesterday' }
  ]
};

export default function FacultyMessagesPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [chats, setChats] = useState<ChatHistory>(initialChats);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    // Scroll to bottom whenever selected student or chats update
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedStudent, chats, isTyping]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/users/students');
      const fetchedStudents = res.data || [];
      setStudents(fetchedStudents.length > 0 ? fetchedStudents : fallbackStudents);
      
      // Auto-select first student if available
      if (fetchedStudents.length > 0) {
        setSelectedStudent(fetchedStudents[0]);
      } else {
        setSelectedStudent(fallbackStudents[0]);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
      setStudents(fallbackStudents);
      setSelectedStudent(fallbackStudents[0]);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !newMessage.trim()) return;

    const studentId = selectedStudent._id;
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'faculty',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const studentChat = chats[studentId] || [];
    const updatedChats = {
      ...chats,
      [studentId]: [...studentChat, userMsg]
    };

    setChats(updatedChats);
    const sentText = newMessage.trim().toLowerCase();
    setNewMessage('');

    // Trigger simulated student response after 1.5s
    setIsTyping(true);
    setTimeout(() => {
      let replyText = "Got it! Thanks for the updates. I will review it.";
      if (sentText.includes('assignment') || sentText.includes('grade') || sentText.includes('score') || sentText.includes('marks')) {
        replyText = "Thank you Professor! I will incorporate your review points and make sure the next implementation is correct.";
      } else if (sentText.includes('late') || sentText.includes('deadline') || sentText.includes('extend')) {
        replyText = "Thank you so much for the extra time, Professor! I really appreciate it.";
      } else if (sentText.includes('hello') || sentText.includes('hi') || sentText.includes('hey')) {
        replyText = "Hello Professor! How can I help you today?";
      }

      const botMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: 'student',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChats(prev => ({
        ...prev,
        [studentId]: [...(prev[studentId] || []), botMsg]
      }));
      setIsTyping(false);
    }, 1500);
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getActiveMessages = () => {
    if (!selectedStudent) return [];
    return chats[selectedStudent._id] || [];
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
          <MessageSquare className="h-8 w-8 text-indigo-600" />
          Student Communication Workspace
        </h1>
        <p className="text-gray-500 mt-1">Send personal reminders, reply to student queries, and clear assignment doubts directly.</p>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex h-[calc(100vh-16rem)] min-h-[500px]">
        
        {/* Left Side: Students List */}
        <div className="w-80 border-r border-slate-100 dark:border-slate-800 flex flex-col bg-slate-50/50 dark:bg-slate-950/25">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-850">
            {loading ? (
              <div className="flex justify-center items-center py-10">
                <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
              </div>
            ) : filteredStudents.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-sm">No students found</div>
            ) : (
              filteredStudents.map(student => {
                const isActive = selectedStudent?._id === student._id;
                const lastMsg = chats[student._id]?.slice(-1)[0];
                
                return (
                  <button
                    key={student._id}
                    onClick={() => setSelectedStudent(student)}
                    className={`w-full p-4 text-left flex gap-3 transition-colors ${
                      isActive ? 'bg-indigo-50/80 dark:bg-indigo-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/20'
                    }`}
                  >
                    <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h4 className="font-semibold text-slate-900 dark:text-white truncate text-sm">{student.name}</h4>
                        <span className="text-[10px] text-slate-400 shrink-0">{lastMsg?.timestamp || ''}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">
                        {lastMsg ? lastMsg.text : 'No messages yet'}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Chat Window */}
        <div className="flex-1 flex flex-col bg-white dark:bg-slate-900">
          {selectedStudent ? (
            <>
              {/* Chat Header */}
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{selectedStudent.name}</h3>
                    <p className="text-xs text-slate-400">{selectedStudent.email}</p>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/20 dark:bg-slate-950/5">
                {getActiveMessages().map((msg) => {
                  const isFaculty = msg.sender === 'faculty';
                  return (
                    <div 
                      key={msg.id}
                      className={`flex ${isFaculty ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[70%] rounded-2xl p-4 shadow-sm text-sm ${
                        isFaculty 
                          ? 'bg-indigo-600 text-white rounded-tr-none' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'
                      }`}>
                        <p className="leading-relaxed">{msg.text}</p>
                        <div className={`text-[10px] mt-1.5 text-right ${isFaculty ? 'text-indigo-200' : 'text-slate-400'}`}>
                          {msg.timestamp}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-2xl p-3.5 rounded-tl-none flex items-center gap-1.5 shadow-sm">
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" />
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-100 dark:border-slate-800 flex gap-3">
                <input
                  type="text"
                  placeholder={`Send message to ${selectedStudent.name}...`}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition-all"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
              <MessageSquare className="h-12 w-12 text-slate-300 mb-3" />
              <p>Select a student from the sidebar to start messaging</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
