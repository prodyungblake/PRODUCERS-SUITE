import React, { useState, useEffect } from 'react';
import { Save, Lock, Eye, EyeOff } from 'lucide-react';

const Settings: React.FC = () => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  // Note: In a real secure environment, keys should be handled by a backend proxy 
  // or user-provided for client-side tools.
  // We'll simulate reading from "secure storage" (env or local)
  
  useEffect(() => {
    const key = process.env.API_KEY;
    if (key) setApiKey(key);
  }, []);

  const handleSave = () => {
    // In a real app, this would persist to a secure vault or prompt a re-auth
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Lock className="text-primary" /> Security & Configuration
      </h2>

      <div className="bg-card p-6 rounded-xl border border-white/5 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Gemini API Key</label>
          <div className="relative">
            <input
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              disabled
              className="w-full bg-black/30 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
              placeholder="ENV_VAR_DETECTED"
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-3 text-gray-500 hover:text-white"
            >
              {showKey ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            The API Key is currently loaded from `process.env.API_KEY`. 
            Changes here are disabled for this demo.
          </p>
        </div>

        <div className="pt-4 border-t border-white/5">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-10 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </div>
            <span className="text-gray-300 group-hover:text-white transition-colors">Enable GPU Acceleration (WebGPU)</span>
          </label>
        </div>

        <div className="pt-4 border-t border-white/5">
           <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-10 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
            </div>
            <span className="text-gray-300 group-hover:text-white transition-colors">Auto-Sync to Google Drive</span>
          </label>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/50 font-bold py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          {saved ? <CheckCircleIcon /> : <Save size={18} />}
          {saved ? 'Settings Saved' : 'Save Configuration'}
        </button>
      </div>
    </div>
  );
};

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default Settings;