export default function PlaceholderPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center p-12 text-center animate-in fade-in zoom-in-95">
      <div className="rounded-full bg-blue-500/10 p-6 text-blue-500 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Module Under Construction</h1>
      <p className="text-gray-500 max-w-md">This module is currently being built in the upcoming phases. Please check back later!</p>
    </div>
  );
}
