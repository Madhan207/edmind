'use client';

import { useState } from 'react';
import api from '../../../../lib/axios';
import { 
  Briefcase, BrainCircuit, Sparkles, Loader2, Send, 
  User, CheckCircle2, ChevronRight, Play, RefreshCw, Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  role: 'interviewer' | 'candidate';
  text: string;
}

export default function PlacementPrep() {
  const [role, setRole] = useState('Full Stack Software Engineer');
  const [difficulty, setDifficulty] = useState('Medium');
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Evaluation state at end
  const [evaluating, setEvaluating] = useState(false);
  const [evalResults, setEvalResults] = useState<string>('');

  const startInterview = async () => {
    setLoading(true);
    setInterviewStarted(true);
    setMessages([]);
    setEvalResults('');
    try {
      const prompt = `You are a technical recruiter. Start a mock technical interview for a candidate applying for the role of: ${role} at difficulty level: ${difficulty}.
State your introduction and ask the first short technical question. Do not ask multiple questions. Be concise.`;
      
      const res = await api.post('/ai/chat', { prompt });
      setMessages([{ role: 'interviewer', text: res.data.text }]);
    } catch (e) {
      console.error(e);
      setMessages([{ role: 'interviewer', text: 'Error starting interview. Please check Gemini API Key configuration.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const candidateMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'candidate', text: candidateMsg }]);
    setLoading(true);

    try {
      // Pass the entire conversation history to Gemini
      const historyStr = [...messages, { role: 'candidate', text: candidateMsg }]
        .map(m => `${m.role === 'interviewer' ? 'Interviewer' : 'Candidate'}: ${m.text}`)
        .join('\n\n');
        
      const prompt = `Here is the mock interview conversation history so far for the role of ${role} (${difficulty} difficulty):\n${historyStr}\n\nAs the interviewer, respond naturally to the candidate's last answer. Give brief feedback if necessary, and ask the next single technical question. Keep it concise.`;

      const res = await api.post('/ai/chat', { prompt });
      setMessages(prev => [...prev, { role: 'interviewer', text: res.data.text }]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const finishAndEvaluate = async () => {
    setEvaluating(true);
    try {
      const historyStr = messages
        .map(m => `${m.role === 'interviewer' ? 'Interviewer' : 'Candidate'}: ${m.text}`)
        .join('\n\n');

      const prompt = `Here is the transcript of a mock interview for the role of ${role}:\n${historyStr}\n\nProvide a comprehensive, professional evaluation of the candidate. Grade their answers out of 100, analyze their strengths, areas for improvement, and give a recommendation on whether they should pass to the next round. Format your response beautifully in clear markdown.`;

      const res = await api.post('/ai/chat', { prompt });
      setEvalResults(res.data.text);
    } catch (e) {
      console.error(e);
    } finally {
      setEvaluating(false);
    }
  };

  const resetInterview = () => {
    setInterviewStarted(false);
    setMessages([]);
    setEvalResults('');
  };

  // Mock matched jobs for student profile
  const matchedJobs = [
    { title: 'Associate Software Engineer', company: 'Google Cloud India', location: 'Bengaluru (Hybrid)', matchScore: 94, salary: '₹18 - ₹24 LPA' },
    { title: 'React Frontend Developer', company: 'Razorpay', location: 'Remote', matchScore: 89, salary: '₹12 - ₹15 LPA' },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      {/* Header Image */}
      <div className="h-40 w-full relative rounded-2xl overflow-hidden border border-white/10 shadow-sm">
        <img 
          src="/career-mentor-header.png" 
          alt="Career Mentor" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent"></div>
        <div className="absolute bottom-4 left-6">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Briefcase className="h-8 w-8 text-indigo-600 drop-shadow-sm" /> Placement Prep & Mentor
          </h1>
          <p className="text-gray-200 mt-1 max-w-2xl text-sm drop-shadow">Practice interview questions with AI and discover jobs matched to your skills.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Mock Interview Panel */}
        <div className={`lg:col-span-2 rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm flex flex-col overflow-hidden ${
          interviewStarted ? 'h-[calc(100vh-14rem)]' : 'min-h-[500px] py-4'
        }`}>
          <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a] flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-1.5">
              <BrainCircuit className="h-5 w-5 text-indigo-500" /> 
              AI Mock Interviewer
            </h3>
            {interviewStarted && (
              <button 
                onClick={resetInterview}
                className="text-xs flex items-center gap-1 bg-gray-100 dark:bg-white/10 px-3 py-1.5 rounded-lg hover:bg-gray-200"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Restart
              </button>
            )}
          </div>

          {!interviewStarted ? (
            <div className="flex-1 p-6 flex flex-col justify-center max-w-lg mx-auto space-y-6">
              <div className="text-center space-y-2">
                <BrainCircuit className="h-12 w-12 text-indigo-500 mx-auto" />
                <h4 className="font-bold text-lg text-gray-900 dark:text-white">Start Interview Simulator</h4>
                <p className="text-sm text-gray-500">Practice live technical questions. Gemini will assess your answers and offer recruiting feedback.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Target Job Role</label>
                  <select 
                    value={role} 
                    onChange={e => setRole(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm"
                  >
                    <option>Full Stack Software Engineer</option>
                    <option>Frontend Web Engineer</option>
                    <option>Backend Developer (Node/Python)</option>
                    <option>AI / Machine Learning Engineer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Interview Difficulty</label>
                  <div className="flex gap-3">
                    {['Easy', 'Medium', 'Hard'].map(d => (
                      <button 
                        key={d} 
                        onClick={() => setDifficulty(d)}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                          difficulty === d 
                            ? 'bg-indigo-600 border-indigo-600 text-white' 
                            : 'border-gray-200 dark:border-gray-800 hover:bg-gray-50'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={startInterview}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Play className="h-5 w-5 fill-white" /> Start Simulation</>}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((m, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-start gap-3 max-w-[80%] ${
                      m.role === 'candidate' ? 'ml-auto flex-row-reverse' : ''
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl text-xs font-semibold ${
                      m.role === 'candidate' ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-800 dark:text-gray-200'
                    }`}>
                      {m.role === 'candidate' ? <User className="h-4 w-4" /> : <BrainCircuit className="h-4 w-4" />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm ${
                      m.role === 'candidate' 
                        ? 'bg-indigo-500 text-white' 
                        : 'bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 text-gray-700 dark:text-gray-300'
                    }`}>
                      <p className="whitespace-pre-wrap">{m.text}</p>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Loader2 className="h-4 w-4 animate-spin text-indigo-500" />
                    <span>AI Interviewer is evaluating and thinking of the next question...</span>
                  </div>
                )}

                {evalResults && (
                  <div className="p-6 bg-emerald-50/50 dark:bg-emerald-500/5 border border-emerald-100/50 dark:border-emerald-500/10 rounded-2xl space-y-4">
                    <h4 className="font-bold text-emerald-800 dark:text-emerald-400 text-lg flex items-center gap-1.5">
                      <Star className="h-5 w-5 fill-emerald-500 text-emerald-500" />
                      Detailed Interview Evaluation
                    </h4>
                    <div className="prose prose-sm dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {evalResults}
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-gray-100 dark:border-white/5 bg-gray-50/30 dark:bg-[#151515]">
                {evalResults ? (
                  <button 
                    onClick={resetInterview}
                    className="w-full py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 text-sm"
                  >
                    Start a New Interview
                  </button>
                ) : (
                  <form onSubmit={handleSend} className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="Type your response here..."
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      disabled={loading}
                      className="flex-1 px-4 py-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button 
                      type="submit"
                      disabled={loading || !input.trim()}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                    {messages.length >= 3 && (
                      <button 
                        type="button"
                        onClick={finishAndEvaluate}
                        disabled={loading || evaluating}
                        className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 flex items-center gap-1"
                      >
                        {evaluating ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Finish & Evaluate'}
                      </button>
                    )}
                  </form>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar / Matched Jobs */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] p-5 shadow-sm">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-500" />
              AI Match Job Openings
            </h3>
            <div className="space-y-4">
              {matchedJobs.map((job, idx) => (
                <div key={idx} className="p-4 border border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-[#1a1a1a] rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-sm">{job.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{job.company}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      {job.matchScore}% Match
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{job.location}</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-300">{job.salary}</span>
                  </div>
                  <button className="w-full py-1.5 bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 text-indigo-600 rounded-lg text-xs font-semibold flex items-center justify-center gap-1">
                    Apply Now <ChevronRight className="h-3 w-3" />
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
