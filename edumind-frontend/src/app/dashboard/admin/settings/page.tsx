'use client';

import { useState } from 'react';
import { Settings, Shield, Globe, Bell, Palette, Database, Save, Loader2, CheckCircle } from 'lucide-react';

export default function AdminSettingsPage() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    institutionName: 'EduMind University',
    timezone: 'Asia/Kolkata',
    language: 'English',
    emailNotifications: true,
    autoPublishResults: false,
    allowStudentRetake: false,
    maxSubmissionSize: 10,
    academicYear: '2025-2026',
    currentSemester: 'Odd',
    aiModel: 'gemini-flash-latest',
    aiTemperature: '0.1',
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    setSaving(false);
  };

  const toggle = (key: keyof typeof settings) => setSettings(s => ({ ...s, [key]: !s[key as keyof typeof settings] }));

  const Toggle = ({ k }: { k: 'emailNotifications' | 'autoPublishResults' | 'allowStudentRetake' }) => (
    <button type="button" onClick={() => toggle(k)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings[k] ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-700'}`}>
      <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${settings[k] ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );

  return (
    <div className="max-w-4xl space-y-6 pb-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
            <Settings className="h-8 w-8 text-gray-600" /> System Settings
          </h1>
          <p className="text-gray-500 mt-1">Configure global platform settings and preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Institution */}
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
            <Globe className="h-5 w-5 text-blue-500" /> Institution Settings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1.5">Institution Name</label>
              <input value={settings.institutionName} onChange={e => setSettings({...settings, institutionName: e.target.value})}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Academic Year</label>
              <input value={settings.academicYear} onChange={e => setSettings({...settings, academicYear: e.target.value})}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Current Semester</label>
              <select value={settings.currentSemester} onChange={e => setSettings({...settings, currentSemester: e.target.value})}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-blue-500">
                <option>Odd</option>
                <option>Even</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Timezone</label>
              <select value={settings.timezone} onChange={e => setSettings({...settings, timezone: e.target.value})}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-blue-500">
                <option>Asia/Kolkata</option>
                <option>UTC</option>
                <option>America/New_York</option>
                <option>Europe/London</option>
              </select>
            </div>
          </div>
        </div>

        {/* AI Engine */}
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
            <Database className="h-5 w-5 text-purple-500" /> AI Engine Configuration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1.5">AI Model</label>
              <select value={settings.aiModel} onChange={e => setSettings({...settings, aiModel: e.target.value})}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500">
                <option value="gemini-flash-latest">Gemini Flash (Default)</option>
                <option value="gemini-pro">Gemini Pro (Higher Quality)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Temperature (Grading Strictness)</label>
              <input type="number" min="0" max="1" step="0.1" value={settings.aiTemperature} onChange={e => setSettings({...settings, aiTemperature: e.target.value})}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-purple-500" />
              <p className="text-xs text-gray-400 mt-1">0.0 = Very strict, 1.0 = More lenient</p>
            </div>
          </div>
        </div>

        {/* Toggles */}
        <div className="rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-[#111] shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2 border-b border-gray-100 dark:border-white/5 pb-3">
            <Bell className="h-5 w-5 text-orange-500" /> Platform Behavior
          </h2>
          <div className="space-y-5">
            {([
              { key: 'emailNotifications' as const, label: 'Email Notifications', desc: 'Send email alerts for new assignments and results.' },
              { key: 'autoPublishResults' as const, label: 'Auto-Publish Results', desc: 'Automatically publish AI grades without faculty review.' },
              { key: 'allowStudentRetake' as const, label: 'Allow Assignment Retakes', desc: 'Let students resubmit assignments for a new AI evaluation.' },
            ]).map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{label}</p>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
                <Toggle k={key} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={saving}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-sm hover:bg-blue-700 transition-all disabled:opacity-50">
            {saving ? <><Loader2 className="h-5 w-5 animate-spin" /> Saving...</> :
             saved  ? <><CheckCircle className="h-5 w-5" /> Saved!</>  :
             <><Save className="h-5 w-5" /> Save Settings</>}
          </button>
        </div>
      </form>
    </div>
  );
}
