import Link from 'next/link';
import { Brain, BookOpen, MessageSquare, Briefcase, TrendingUp, FileText } from 'lucide-react';

export default function Home() {
  const features = [
    { icon: MessageSquare, color: 'text-indigo-500', bg: 'bg-indigo-500/10', title: 'AI Personal Teacher', desc: 'Get instant answers to academic questions in any subject.' },
    { icon: FileText, color: 'text-violet-500', bg: 'bg-violet-500/10', title: 'PDF Learning Assistant', desc: 'Upload notes and generate summaries, flashcards, and quizzes.' },
    { icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-500/10', title: 'AI Quiz Generator', desc: 'Auto-generate MCQs, coding questions, and mock tests.' },
    { icon: Briefcase, color: 'text-emerald-500', bg: 'bg-emerald-500/10', title: 'Career Mentor', desc: 'AI-powered mock interviews, resume builder, and roadmaps.' },
    { icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-500/10', title: 'Student Analytics', desc: 'Visualise attendance, marks, weak topics, and daily goals.' },
    { icon: Brain, color: 'text-rose-500', bg: 'bg-rose-500/10', title: 'AI Mind Maps', desc: 'Instantly generate visual mind maps from any topic or text.' },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-5 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">EduMind AI</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">
            Sign In
          </Link>
          <Link
            href="/login"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition"
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center text-center px-4 pt-24 pb-20 overflow-hidden">
        {/* Blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/15 rounded-full filter blur-3xl animate-blob" />
        <div className="absolute top-10 right-1/4 w-80 h-80 bg-violet-500/15 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-10 left-1/2 w-72 h-72 bg-blue-500/10 rounded-full filter blur-3xl animate-blob animation-delay-4000" />

        <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary mb-8">
          🚀 Final Year Project · AI + Full Stack · 2025
        </div>

        <h1 className="relative z-10 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl bg-clip-text text-transparent bg-gradient-to-br from-primary via-violet-500 to-indigo-600">
          EduMind AI
        </h1>

        <p className="relative z-10 mt-6 max-w-2xl text-lg sm:text-xl text-muted-foreground">
          One Platform for <strong className="text-foreground">Learning</strong>, <strong className="text-foreground">Assessment</strong>,{' '}
          <strong className="text-foreground">Career Guidance</strong>, and{' '}
          <strong className="text-foreground">AI Mentorship</strong>. Built for the next generation of engineers.
        </p>

        <div className="relative z-10 mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            id="hero-cta"
            href="/login"
            className="rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90 transition"
          >
            Get Started – It's Free
          </Link>
          <a
            href="#features"
            className="rounded-xl border border-border bg-background px-8 py-3.5 text-base font-semibold text-foreground hover:bg-accent transition"
          >
            Explore Features ↓
          </a>
        </div>

        {/* Badge row */}
        <div className="relative z-10 mt-12 flex flex-wrap justify-center gap-3">
          {['20+ AI Features', 'Gemini API', 'Next.js', 'MongoDB', 'JWT Auth', 'Deployment Ready'].map((b) => (
            <span key={b} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              {b}
            </span>
          ))}
        </div>

        {/* Mockup Preview */}
        <div className="relative z-10 mt-16 max-w-5xl w-full rounded-2xl border border-border bg-card/50 p-2 shadow-2xl backdrop-blur-md">
          <div className="rounded-xl overflow-hidden border border-border bg-zinc-950 shadow-inner">
            <div className="flex items-center gap-1.5 px-4 py-3 bg-zinc-900 border-b border-zinc-800">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs text-zinc-500 font-mono ml-4">https://edumind-ai.edu/dashboard</span>
            </div>
            <img 
              src="/ai-hero.png" 
              alt="EduMind AI Dashboard" 
              className="w-full h-auto object-cover max-h-[500px]"
            />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="px-8 pb-24 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Everything you need in one place</h2>
          <p className="mt-3 text-muted-foreground text-lg">Powered by Gemini AI, built to help students succeed.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 hover:border-primary/30"
            >
              <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${f.bg} ${f.color} group-hover:scale-110 transition-transform`}>
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-1">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Showcase Section */}
      <section className="px-8 pb-24 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-left">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Interactive Playground</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Write, compile, and run code with real-time AI assistance
          </h2>
          <p className="text-muted-foreground text-lg">
            Our embedded multi-language compiler allows you to practice coding in 7+ languages. Get syntax validation, compiler execution outputs, and prompt AI suggestions on the fly.
          </p>
          <ul className="space-y-3.5">
            {[
              'Support for Python, JS, C++, C, Java, HTML, CSS',
              'Fast sandboxed execution environment',
              'AI tutor integrated directly with compilation context',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-foreground font-medium text-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/login"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition"
          >
            Launch Compiler
          </Link>
        </div>
        
        <div className="rounded-2xl border border-border bg-card/50 p-2 shadow-xl backdrop-blur-md">
          <div className="rounded-xl overflow-hidden border border-border bg-zinc-950">
            <img 
              src="/ai-tutor-preview.png" 
              alt="Interactive AI Code Editor" 
              className="w-full h-auto object-cover max-h-[400px]"
            />
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-8 mb-20 rounded-2xl bg-gradient-to-r from-primary to-violet-600 px-10 py-14 text-center shadow-xl max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white">Ready to elevate your academics?</h2>
        <p className="mt-3 text-white/75">Join thousands of students using EduMind AI to study smarter.</p>
        <Link
          href="/login"
          className="mt-8 inline-block rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-primary shadow-lg hover:bg-white/90 transition"
        >
          Start Learning Today
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        Built with ❤️ by the EduMind AI team · Final Year Project 2025
      </footer>
    </div>
  );
}
