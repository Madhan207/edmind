'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../../../context/AuthContext';
import api from '../../../../lib/axios';
import { FileText, Loader2, CheckCircle, Clock, Search, Send, BrainCircuit, Play } from 'lucide-react';
import Editor from '@monaco-editor/react';

interface Assignment {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
  createdBy: { name: string };
  createdAt: string;
}

interface Submission {
  _id: string;
  assignmentId: string | any;
  content: string;
  aiScore: number;
  aiFeedback: string;
  isGraded: boolean;
  createdAt: string;
}

export default function StudentAssignmentsPage() {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [submissionText, setSubmissionText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isEditor, setIsEditor] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [assignmentsRes, submissionsRes] = await Promise.all([
        api.get('/assignments'),
        api.get('/assignments/submissions')
      ]);
      setAssignments(assignmentsRes.data);
      setSubmissions(submissionsRes.data);
    } catch (error) {
      console.error('Failed to fetch assignments', error);
    } finally {
      setLoading(false);
    }
  };

  const getSubmission = (assignmentId: string) => {
    return submissions.find(s => 
      (typeof s.assignmentId === 'string' ? s.assignmentId : s.assignmentId?._id) === assignmentId
    );
  };

  const handleSubmit = async () => {
    if (!selectedAssignment || !submissionText.trim()) return;
    
    setSubmitting(true);
    try {
      await api.post(`/assignments/${selectedAssignment._id}/submit`, {
        content: submissionText
      });
      // Refresh
      await fetchData();
      setSelectedAssignment(null);
      setSubmissionText('');
      setIsEditor(false);
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to submit assignment');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-6rem)] gap-6 animate-in fade-in zoom-in-95 duration-300">
      
      {/* Assignments List Sidebar */}
      <div className="w-[350px] flex flex-col rounded-xl border bg-card shadow-sm overflow-hidden flex-shrink-0">
        <div className="border-b px-4 py-4 bg-muted/30">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-500" />
            My Assignments
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {assignments.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground p-4">No active assignments.</p>
          ) : (
            assignments.map((assignment) => {
              const submission = getSubmission(assignment._id);
              const isSelected = selectedAssignment?._id === assignment._id;
              
              return (
                <div 
                  key={assignment._id}
                  onClick={() => setSelectedAssignment(assignment)}
                  className={`cursor-pointer rounded-lg border p-4 transition-colors hover:border-blue-500/50 ${
                    isSelected ? 'border-blue-500 bg-blue-500/5' : 'bg-card'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium leading-tight">{assignment.title}</h3>
                    {submission ? (
                      <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <Clock className="h-4 w-4 text-amber-500 flex-shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground flex justify-between items-center mt-3">
                    <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    {submission && (
                      <span className="font-semibold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        Score: {submission.aiScore}/100
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 rounded-xl border bg-card shadow-sm overflow-hidden flex flex-col">
        {!selectedAssignment ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-8 text-center">
            <div className="rounded-full bg-blue-500/10 p-6 text-blue-500 mb-4">
              <Search className="h-10 w-10" />
            </div>
            <p>Select an assignment from the list to view details or submit your work.</p>
          </div>
        ) : (
          <>
            <div className="border-b px-6 py-5 bg-muted/10">
              <h2 className="text-2xl font-bold mb-2">{selectedAssignment.title}</h2>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{selectedAssignment.description}</p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
              {(() => {
                const submission = getSubmission(selectedAssignment._id);
                
                if (submission) {
                  return (
                    <div className="space-y-6 max-w-3xl">
                      <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                        <div className="bg-emerald-500/10 px-4 py-3 border-b border-emerald-500/20 flex items-center justify-between">
                          <h3 className="font-semibold text-emerald-700 flex items-center gap-2">
                            <BrainCircuit className="h-5 w-5" />
                            AI Evaluation Results
                          </h3>
                          <span className="text-xl font-bold text-emerald-600">{submission.aiScore}/100</span>
                        </div>
                        <div className="p-5 text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">
                          {submission.aiFeedback}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-semibold text-muted-foreground mb-2 ml-1">Your Submission:</h4>
                        <div className="rounded-lg border bg-muted/30 p-4 font-mono text-sm overflow-x-auto whitespace-pre-wrap text-gray-600">
                          {submission.content}
                        </div>
                      </div>
                    </div>
                  );
                }
                
                // Not submitted yet
                return (
                  <div className="h-full flex flex-col max-w-4xl space-y-4">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-medium flex items-center gap-2">
                        Your Work
                      </h3>
                      <button 
                        onClick={() => setIsEditor(!isEditor)}
                        className="text-xs text-blue-600 hover:underline"
                      >
                        {isEditor ? 'Switch to Text Area' : 'Switch to Code Editor'}
                      </button>
                    </div>
                    
                    <div className="flex-1 rounded-lg border bg-white shadow-sm overflow-hidden">
                      {isEditor ? (
                        <Editor
                          height="100%"
                          defaultLanguage="python"
                          theme="vs-light"
                          value={submissionText}
                          onChange={(v) => setSubmissionText(v || '')}
                          options={{ minimap: { enabled: false }, padding: { top: 16 } }}
                        />
                      ) : (
                        <textarea
                          value={submissionText}
                          onChange={(e) => setSubmissionText(e.target.value)}
                          placeholder="Type or paste your answer here..."
                          className="w-full h-full p-4 resize-none outline-none"
                        />
                      )}
                    </div>
                    
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={handleSubmit}
                        disabled={submitting || !submissionText.trim()}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow hover:bg-blue-700 focus:outline-none disabled:opacity-50 disabled:pointer-events-none transition-colors"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            AI is Grading...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Submit to AI Grader
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
