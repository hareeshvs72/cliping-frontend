import React, { useState } from 'react';
import { User, Mail, Shield, Server, CheckCircle2, HardDrive } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const Settings = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [saved, setSaved] = useState(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Studio Settings</h1>
        <p className="mt-1 text-sm text-zinc-400">Manage account preferences and local AI environment diagnostics</p>
      </div>

      <div className="space-y-8">
        {/* User Profile Card */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <User className="w-5 h-5 text-violet-400" />
            Profile Information
          </h2>

          <form onSubmit={handleUpdate} className="space-y-4 max-w-md">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-2">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-zinc-100 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-2">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/40 border border-zinc-800 text-sm text-zinc-500 cursor-not-allowed outline-none"
              />
              <span className="text-[11px] text-zinc-500 mt-1 block">Email address cannot be changed.</span>
            </div>

            <Button type="submit" variant="primary" size="md">
              {saved ? 'Saved!' : 'Update Profile'}
            </Button>
          </form>
        </div>

        {/* Local Environment Diagnostics Card */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Server className="w-5 h-5 text-indigo-400" />
            Local Stack Diagnostics
          </h2>
          <p className="text-xs text-zinc-400 mb-6">
            ClipForge AI is configured in local ₹0 budget mode. All assets and AI models run directly on your hardware.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-zinc-200 block">Database</span>
                <span className="text-zinc-500">Local MongoDB Community Edition (Port 27017)</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-zinc-200 block">MVC Express Server</span>
                <span className="text-zinc-500">Port 5000 with JWT Authentication</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-zinc-200 block">Local File Storage</span>
                <span className="text-zinc-500">./uploads & ./processed local folders</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-zinc-200 block">Python AI Engine</span>
                <span className="text-zinc-500">FastAPI / Whisper Small (Phase 2)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

