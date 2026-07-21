'use client';

import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Code2, Terminal, Loader2, AlertCircle } from 'lucide-react';
import api from '../../../../lib/axios';

const LANGUAGES = [
  { id: 'python', name: 'Python 3', defaultCode: 'print("Hello, EduMind!")\n' },
  { id: 'javascript', name: 'JavaScript (Node.js)', defaultCode: 'console.log("Hello, EduMind!");\n' },
  { id: 'cpp', name: 'C++', defaultCode: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, EduMind!" << std::endl;\n    return 0;\n}\n' },
  { id: 'c', name: 'C', defaultCode: '#include <stdio.h>\n\nint main() {\n    printf("Hello, EduMind!\\n");\n    return 0;\n}\n' },
  { id: 'java', name: 'Java', defaultCode: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, EduMind!");\n    }\n}\n' },
  { id: 'html', name: 'HTML', defaultCode: '<!DOCTYPE html>\n<html>\n<head>\n  <title>EduMind</title>\n</head>\n<body>\n  <h1>Hello, EduMind!</h1>\n</body>\n</html>\n' },
  { id: 'css', name: 'CSS', defaultCode: 'body {\n  background-color: #1e1e1e;\n  color: #4ade80;\n  font-family: sans-serif;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n}\n' },
];

export default function CodingPage() {
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [code, setCode] = useState(language.defaultCode);
  const [output, setOutput] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [error, setError] = useState('');

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = LANGUAGES.find((l) => l.id === e.target.value) || LANGUAGES[0];
    setLanguage(selected);
    setCode(selected.defaultCode);
    setOutput('');
    setError('');
  };

  const runCode = async () => {
    setIsExecuting(true);
    setOutput('');
    setError('');
    
    try {
      const { data } = await api.post('/ai/execute', {
        language: language.id,
        code,
      });
      
      if (data.stderr) {
        setOutput(data.output);
        setError('Program exited with errors (see output).');
      } else {
        setOutput(data.output || 'Program ran successfully with no output.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to connect to the compilation server.');
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] gap-6 animate-in fade-in zoom-in-95 duration-300">
      {/* Editor Section */}
      <div className="flex-1 flex flex-col rounded-xl border bg-card shadow-sm overflow-hidden">
        
        {/* Editor Header */}
        <div className="flex items-center justify-between border-b bg-muted/30 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
              <Code2 className="h-4 w-4" />
            </div>
            <h2 className="font-semibold text-sm">Code Editor</h2>
          </div>
          
          <div className="flex items-center gap-3">
            <select 
              value={language.id} 
              onChange={handleLanguageChange}
              className="h-8 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id}>{lang.name}</option>
              ))}
            </select>
            
            <button
              onClick={runCode}
              disabled={isExecuting}
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md bg-emerald-500 px-4 text-sm font-medium text-white shadow transition-colors hover:bg-emerald-600 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
            >
              {isExecuting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4 fill-current" />}
              Run Code
            </button>
          </div>
        </div>

        {/* Monaco Editor */}
        <div className="flex-1">
          <Editor
            height="100%"
            language={language.id === 'cpp' ? 'cpp' : language.id}
            theme="vs-dark"
            value={code}
            onChange={(val) => setCode(val || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              padding: { top: 16 },
              scrollBeyondLastLine: false,
              roundedSelection: false,
            }}
          />
        </div>
      </div>

      {/* Output Terminal Section */}
      <div className="w-[400px] flex flex-col rounded-xl border bg-[#1e1e1e] shadow-sm overflow-hidden">
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#2d2d2d] px-4 py-3">
          <Terminal className="h-4 w-4 text-gray-400" />
          <h2 className="font-semibold text-sm text-gray-200">Terminal Output</h2>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto font-mono text-sm text-gray-300">
          {isExecuting ? (
            <div className="flex items-center gap-2 text-emerald-400">
              <Loader2 className="h-4 w-4 animate-spin" />
              Compiling & Running...
            </div>
          ) : error ? (
            <>
              <div className="flex items-center gap-2 text-rose-500 mb-2 font-sans font-medium">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
              <pre className="text-rose-400 whitespace-pre-wrap">{output}</pre>
            </>
          ) : output ? (
            <pre className="whitespace-pre-wrap text-emerald-400">{output}</pre>
          ) : (
            <span className="text-gray-500">Run your code to see the output here...</span>
          )}
        </div>
      </div>
    </div>
  );
}
