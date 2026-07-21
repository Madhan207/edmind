'use client';

import { useState } from 'react';
import api from '../../../../lib/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, User, GraduationCap, Briefcase, Code, Award, 
  Plus, Trash2, Printer, BrainCircuit, Sparkles, Loader2, Info, CheckCircle, List
} from 'lucide-react';

interface Education {
  school: string;
  degree: string;
  major: string;
  gpa: string;
  year: string;
}

interface Experience {
  company: string;
  role: string;
  duration: string;
  details: string;
}

interface Project {
  title: string;
  tech: string;
  details: string;
}

export default function ResumeBuilder() {
  const [activeTab, setActiveTab] = useState<'info' | 'education' | 'experience' | 'projects' | 'skills' | 'achievements'>('info');
  const [personalInfo, setPersonalInfo] = useState({
    name: 'Madhan Kumar',
    email: 'madhan@example.com',
    phone: '+91 98765 43210',
    location: 'Chennai, India',
    github: 'github.com/madhan',
    linkedin: 'linkedin.com/in/madhan',
    summary: 'Enthusiastic Computer Science student passionate about Full Stack Web Development and AI Integration.'
  });

  const [education, setEducation] = useState<Education[]>([
    { school: 'EduMind University', degree: 'B.Tech', major: 'Computer Science', gpa: '9.2', year: '2022 - 2026' }
  ]);

  const [experience, setExperience] = useState<Experience[]>([
    { company: 'TechSolutions Inc', role: 'Web Development Intern', duration: 'Summer 2025', details: 'Assisted in building responsive React frontends.\nCollaborated with UI developers to implement interactive dashboards.' }
  ]);

  const [projects, setProjects] = useState<Project[]>([
    { title: 'EduMind AI Academic ERP', tech: 'React, Node.js, Express, MongoDB, Gemini API', details: 'Built a collaborative dashboard for students and faculty tracking.\nIntegrated Gemini API to grade code submissions automatically.' }
  ]);

  const [skills, setSkills] = useState<string>('JavaScript, TypeScript, React.js, Next.js, Node.js, Express, MongoDB, Tailwind CSS, Python, Git');
  const [achievements, setAchievements] = useState<string>('Won 1st Place in University Hackathon 2025.\nSecured Academic Excellence Award for consecutive 4 semesters.');
  const [certs, setCerts] = useState<string>('Google Advanced React Developer Certificate.\nAWS Certified Cloud Practitioner.');

  // AI Evaluation state
  const [aiScore, setAiScore] = useState<number | null>(null);
  const [aiFeedback, setAiFeedback] = useState<string>('');
  const [aiImprovements, setAiImprovements] = useState<string[]>([]);
  const [aiAtsIssues, setAiAtsIssues] = useState<string[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  const triggerAIReview = async () => {
    try {
      setLoadingAI(true);
      setShowAiModal(true);
      const res = await api.post('/ai/resume-review', {
        resumeData: {
          personalInfo,
          education,
          experience,
          projects,
          skills,
          achievements,
          certs
        }
      });
      setAiScore(res.data.score);
      setAiFeedback(res.data.feedback);
      setAiImprovements(res.data.improvements || []);
      setAiAtsIssues(res.data.atsIssues || []);
    } catch (e) {
      console.error(e);
      setAiFeedback('Could not reach AI optimization service. Make sure Gemini API Key is valid.');
    } finally {
      setLoadingAI(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Dynamic print-override stylesheet to isolate resume preview sheet */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #resume-preview-sheet,
          #resume-preview-sheet * {
            visibility: visible !important;
          }
          #resume-preview-sheet {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
            background: white !important;
            color: black !important;
          }
        }
      `}</style>

      {/* Header (Hidden in Print) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <FileText className="h-8 w-8 text-blue-600" />
            AI Resume Builder
          </h1>
          <p className="text-gray-500 mt-1">Design a professional ATS-friendly resume and optimize it using Gemini AI.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={triggerAIReview}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg text-sm font-medium hover:from-indigo-700 hover:to-purple-700 shadow-sm transition-all"
          >
            <BrainCircuit className="h-4 w-4" />
            AI Optimizer
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white/10 hover:bg-black text-white rounded-lg text-sm font-medium shadow-sm transition-all"
          >
            <Printer className="h-4 w-4" />
            Print / PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Editor Side (Hidden in Print) */}
        <div className="space-y-6 print:hidden">
          <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm overflow-hidden">
            {/* Tab navigation */}
            <div className="flex border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a] overflow-x-auto">
              {[
                { id: 'info', label: 'Contact', icon: User },
                { id: 'education', label: 'Education', icon: GraduationCap },
                { id: 'experience', label: 'Experience', icon: Briefcase },
                { id: 'projects', label: 'Projects', icon: Code },
                { id: 'skills', label: 'Skills', icon: List },
                { id: 'achievements', label: 'Achievements', icon: Award },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                    activeTab === tab.id 
                      ? 'border-blue-600 text-blue-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {activeTab === 'info' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Full Name</label>
                      <input 
                        value={personalInfo.name} 
                        onChange={e => setPersonalInfo({...personalInfo, name: e.target.value})}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <input 
                        value={personalInfo.email} 
                        onChange={e => setPersonalInfo({...personalInfo, email: e.target.value})}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone</label>
                      <input 
                        value={personalInfo.phone} 
                        onChange={e => setPersonalInfo({...personalInfo, phone: e.target.value})}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Location</label>
                      <input 
                        value={personalInfo.location} 
                        onChange={e => setPersonalInfo({...personalInfo, location: e.target.value})}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">GitHub Link</label>
                      <input 
                        value={personalInfo.github} 
                        onChange={e => setPersonalInfo({...personalInfo, github: e.target.value})}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">LinkedIn Link</label>
                      <input 
                        value={personalInfo.linkedin} 
                        onChange={e => setPersonalInfo({...personalInfo, linkedin: e.target.value})}
                        className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Professional Summary</label>
                    <textarea 
                      rows={3}
                      value={personalInfo.summary} 
                      onChange={e => setPersonalInfo({...personalInfo, summary: e.target.value})}
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm resize-none"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-6">
                  {education.map((edu, idx) => (
                    <div key={idx} className="p-4 border border-gray-100 dark:border-white/5 rounded-xl space-y-3 relative">
                      <button 
                        onClick={() => setEducation(education.filter((_, i) => i !== idx))}
                        className="absolute right-3 top-3 p-1.5 hover:bg-rose-50 text-gray-400 hover:text-rose-600 rounded-md transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">School / University</label>
                          <input 
                            value={edu.school} 
                            onChange={e => {
                              const copy = [...education];
                              copy[idx].school = e.target.value;
                              setEducation(copy);
                            }}
                            className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Degree / Course</label>
                          <input 
                            value={edu.degree} 
                            onChange={e => {
                              const copy = [...education];
                              copy[idx].degree = e.target.value;
                              setEducation(copy);
                            }}
                            className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2">
                          <label className="block text-sm font-medium mb-1">Major / Field</label>
                          <input 
                            value={edu.major} 
                            onChange={e => {
                              const copy = [...education];
                              copy[idx].major = e.target.value;
                              setEducation(copy);
                            }}
                            className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">GPA / Score</label>
                          <input 
                            value={edu.gpa} 
                            onChange={e => {
                              const copy = [...education];
                              copy[idx].gpa = e.target.value;
                              setEducation(copy);
                            }}
                            className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={() => setEducation([...education, { school: '', degree: '', major: '', gpa: '', year: '' }])}
                    className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                  >
                    <Plus className="h-4 w-4" /> Add Education
                  </button>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-6">
                  {experience.map((exp, idx) => (
                    <div key={idx} className="p-4 border border-gray-100 dark:border-white/5 rounded-xl space-y-3 relative">
                      <button 
                        onClick={() => setExperience(experience.filter((_, i) => i !== idx))}
                        className="absolute right-3 top-3 p-1.5 hover:bg-rose-50 text-gray-400 hover:text-rose-600 rounded-md transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Company</label>
                          <input 
                            value={exp.company} 
                            onChange={e => {
                              const copy = [...experience];
                              copy[idx].company = e.target.value;
                              setExperience(copy);
                            }}
                            className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Role / Designation</label>
                          <input 
                            value={exp.role} 
                            onChange={e => {
                              const copy = [...experience];
                              copy[idx].role = e.target.value;
                              setExperience(copy);
                            }}
                            className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Duration (e.g. 2024 - Present)</label>
                        <input 
                          value={exp.duration} 
                          onChange={e => {
                            const copy = [...experience];
                            copy[idx].duration = e.target.value;
                            setExperience(copy);
                          }}
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Responsibilities / Work Details</label>
                        <textarea 
                          rows={3}
                          value={exp.details} 
                          onChange={e => {
                            const copy = [...experience];
                            copy[idx].details = e.target.value;
                            setExperience(copy);
                          }}
                          placeholder="List key duties or metrics. Use newlines for bullet points."
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm resize-none"
                        />
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={() => setExperience([...experience, { company: '', role: '', duration: '', details: '' }])}
                    className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                  >
                    <Plus className="h-4 w-4" /> Add Experience
                  </button>
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="space-y-6">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="p-4 border border-gray-100 dark:border-white/5 rounded-xl space-y-3 relative">
                      <button 
                        onClick={() => setProjects(projects.filter((_, i) => i !== idx))}
                        className="absolute right-3 top-3 p-1.5 hover:bg-rose-50 text-gray-400 hover:text-rose-600 rounded-md transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Project Title</label>
                          <input 
                            value={proj.title} 
                            onChange={e => {
                              const copy = [...projects];
                              copy[idx].title = e.target.value;
                              setProjects(copy);
                            }}
                            className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Technologies Used</label>
                          <input 
                            value={proj.tech} 
                            onChange={e => {
                              const copy = [...projects];
                              copy[idx].tech = e.target.value;
                              setProjects(copy);
                            }}
                            className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Project Details</label>
                        <textarea 
                          rows={3}
                          value={proj.details} 
                          onChange={e => {
                            const copy = [...projects];
                            copy[idx].details = e.target.value;
                            setProjects(copy);
                          }}
                          placeholder="Describe the project objective, your role, and achievements. Use newlines for bullet points."
                          className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm resize-none"
                        />
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={() => setProjects([...projects, { title: '', tech: '', details: '' }])}
                    className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                  >
                    <Plus className="h-4 w-4" /> Add Project
                  </button>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Technical & Professional Skills</label>
                    <textarea 
                      rows={6}
                      value={skills} 
                      onChange={e => setSkills(e.target.value)}
                      placeholder="e.g. JavaScript, React, Node.js, Express, UI Design..."
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm font-mono"
                    />
                    <p className="text-xs text-gray-400 mt-1">Separate skills with commas.</p>
                  </div>
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Achievements</label>
                    <textarea 
                      rows={4}
                      value={achievements} 
                      onChange={e => setAchievements(e.target.value)}
                      placeholder="List key awards or competition wins. Use newlines for bullet points."
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Certificates & Licenses</label>
                    <textarea 
                      rows={4}
                      value={certs} 
                      onChange={e => setCerts(e.target.value)}
                      placeholder="List verified external course certificates. Use newlines for bullet points."
                      className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Live A4 Resume Preview */}
        <div 
          id="resume-preview-sheet"
          className="bg-white dark:bg-[#111] p-6 sm:p-10 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg min-h-[297mm] text-gray-800 dark:text-gray-100 flex flex-col justify-between font-serif print:border-none print:shadow-none print:p-0 print:min-h-0"
        >
          <div className="space-y-5">
            {/* Header Details */}
            <div className="text-center border-b pb-4 border-gray-200 dark:border-gray-800 space-y-1.5">
              <h2 className="text-2xl font-bold tracking-wide font-sans text-gray-900 dark:text-white uppercase">{personalInfo.name || 'Your Name'}</h2>
              <div className="text-xs text-gray-500 flex flex-wrap justify-center gap-3 font-sans">
                {personalInfo.email && <span>{personalInfo.email}</span>}
                {personalInfo.phone && <span>{personalInfo.phone}</span>}
                {personalInfo.location && <span>{personalInfo.location}</span>}
              </div>
              <div className="text-xs text-gray-500 flex flex-wrap justify-center gap-3 font-sans font-medium">
                {personalInfo.github && <span className="hover:underline">{personalInfo.github}</span>}
                {personalInfo.linkedin && <span className="hover:underline">{personalInfo.linkedin}</span>}
              </div>
            </div>

            {/* Summary */}
            {personalInfo.summary && (
              <div className="space-y-1">
                <h3 className="text-xs uppercase tracking-wider font-bold font-sans text-gray-500">Summary</h3>
                <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">{personalInfo.summary}</p>
              </div>
            )}

            {/* Experience */}
            {experience.length > 0 && experience[0].company && (
              <div className="space-y-2">
                <h3 className="text-xs uppercase tracking-wider font-bold font-sans text-gray-500 border-b pb-0.5 border-gray-100 dark:border-white/5">Experience</h3>
                <div className="space-y-3">
                  {experience.map((exp, idx) => (
                    <div key={idx} className="space-y-0.5 text-xs">
                      <div className="flex justify-between font-semibold text-gray-900 dark:text-white font-sans">
                        <span>{exp.role} <span className="font-normal text-gray-500">at</span> {exp.company}</span>
                        <span className="text-xs font-normal text-gray-500">{exp.duration}</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5 text-gray-600 dark:text-gray-300 leading-normal">
                        {exp.details.split('\n').filter(line => line.trim()).map((bullet, k) => (
                          <li key={k}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {projects.length > 0 && projects[0].title && (
              <div className="space-y-2">
                <h3 className="text-xs uppercase tracking-wider font-bold font-sans text-gray-500 border-b pb-0.5 border-gray-100 dark:border-white/5">Projects</h3>
                <div className="space-y-3">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="space-y-0.5 text-xs">
                      <div className="flex justify-between font-semibold text-gray-900 dark:text-white font-sans">
                        <span>{proj.title}</span>
                        <span className="text-xs font-normal text-gray-400 font-mono">{proj.tech}</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5 text-gray-600 dark:text-gray-300 leading-normal">
                        {proj.details.split('\n').filter(line => line.trim()).map((bullet, k) => (
                          <li key={k}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {education.length > 0 && education[0].school && (
              <div className="space-y-2">
                <h3 className="text-xs uppercase tracking-wider font-bold font-sans text-gray-500 border-b pb-0.5 border-gray-100 dark:border-white/5">Education</h3>
                <div className="space-y-2">
                  {education.map((edu, idx) => (
                    <div key={idx} className="flex justify-between text-xs">
                      <div>
                        <span className="font-semibold text-gray-900 dark:text-white font-sans">{edu.degree} {edu.major ? `in ${edu.major}` : ''}</span>
                        <span className="text-gray-500 font-sans block text-xs">{edu.school}</span>
                      </div>
                      <div className="text-right text-xs text-gray-500 font-sans">
                        <span>GPA: {edu.gpa}</span>
                        <span className="block">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills */}
            {skills && (
              <div className="space-y-1">
                <h3 className="text-xs uppercase tracking-wider font-bold font-sans text-gray-500 border-b pb-0.5 border-gray-100 dark:border-white/5">Skills</h3>
                <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">{skills}</p>
              </div>
            )}

            {/* Achievements */}
            {achievements && (
              <div className="space-y-1">
                <h3 className="text-xs uppercase tracking-wider font-bold font-sans text-gray-500 border-b pb-0.5 border-gray-100 dark:border-white/5">Achievements</h3>
                <ul className="list-disc pl-5 space-y-0.5 text-xs text-gray-600 dark:text-gray-300 leading-normal">
                  {achievements.split('\n').filter(line => line.trim()).map((bullet, k) => (
                    <li key={k}>{bullet}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Certificates */}
            {certs && (
              <div className="space-y-1">
                <h3 className="text-xs uppercase tracking-wider font-bold font-sans text-gray-500 border-b pb-0.5 border-gray-100 dark:border-white/5">Certificates</h3>
                <ul className="list-disc pl-5 space-y-0.5 text-xs text-gray-600 dark:text-gray-300 leading-normal">
                  {certs.split('\n').filter(line => line.trim()).map((bullet, k) => (
                    <li key={k}>{bullet}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="text-[10px] text-center text-gray-400 pt-6 border-t border-gray-100 dark:border-white/5 font-sans print:hidden">
            Generated via EduMind AI Career Platform
          </div>
        </div>
      </div>

      {/* AI Evaluation Modal (Hidden in Print) */}
      <AnimatePresence>
        {showAiModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm print:hidden">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl w-full max-w-2xl border border-gray-200 dark:border-gray-800 overflow-hidden max-h-[85vh] flex flex-col"
            >
              <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 flex items-center justify-between">
                <h2 className="text-xl font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-2">
                  <BrainCircuit className="h-5 w-5" />
                  Gemini AI Resume Analytics
                </h2>
                <button onClick={() => setShowAiModal(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors text-gray-500">✕</button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 space-y-6">
                {loadingAI ? (
                  <div className="flex flex-col items-center justify-center py-16 gap-3">
                    <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
                    <p className="text-sm text-gray-500">Gemini is analyzing your skills, ATS keywords, and metrics...</p>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col sm:flex-row items-center gap-6 bg-indigo-50 dark:bg-indigo-500/5 p-5 rounded-2xl">
                      <div className="relative h-24 w-24 flex items-center justify-center rounded-full border-4 border-indigo-600 bg-white dark:bg-[#111]">
                        <span className="text-3xl font-bold text-indigo-600">{aiScore}%</span>
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <p className="font-bold text-indigo-900 dark:text-indigo-200 text-lg flex items-center justify-center sm:justify-start gap-1.5">
                          <Sparkles className="h-5 w-5 text-indigo-500" />
                          Resume Strength Rating
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{aiFeedback}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Improvements */}
                      <div className="space-y-3">
                        <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5 text-sm">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                          Recommended Fixes
                        </h3>
                        <ul className="space-y-2">
                          {aiImprovements.map((imp, i) => (
                            <li key={i} className="text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-white/5 p-2.5 rounded-lg border border-gray-100 dark:border-white/5">
                              {imp}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* ATS Warnings */}
                      <div className="space-y-3">
                        <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5 text-sm">
                          <Info className="h-4 w-4 text-amber-500" />
                          ATS Scanning Warnings
                        </h3>
                        <ul className="space-y-2">
                          {aiAtsIssues.length === 0 ? (
                            <li className="text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 p-3 rounded-lg font-medium">
                              No format or scanner layout warnings detected! Excellent job.
                            </li>
                          ) : (
                            aiAtsIssues.map((issue, i) => (
                              <li key={i} className="text-xs text-gray-600 dark:text-gray-400 bg-amber-50/50 dark:bg-amber-500/5 p-2.5 rounded-lg border border-amber-100/50 dark:border-amber-500/10">
                                {issue}
                              </li>
                            ))
                          )}
                        </ul>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
