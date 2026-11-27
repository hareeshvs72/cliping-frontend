import React from 'react';
import Navbar from './Navbar';

const AppLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 antialiased">
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <footer className="border-t border-zinc-900 bg-zinc-950 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 ClipForge AI. Developed with local-first ₹0 budget AI stack.</p>
          <div className="flex items-center gap-4">
            <span>Powered by Whisper & FFmpeg</span>
            <span>•</span>
            <span>MVC Full-Stack SaaS</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;

