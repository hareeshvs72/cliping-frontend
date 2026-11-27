import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Video, Wand2, Subtitles, Zap, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32 px-4 sm:px-6 lg:px-8 border-b border-zinc-900">
        {/* Ambient background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-violet-600/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-300 text-xs font-semibold mb-6 shadow-inner">
            <Sparkles className="w-3.5 h-3.5" />
            <span>₹0 Budget • Local AI Powered • 100% Privacy</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Turn Long Videos into{' '}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Viral Shorts & Reels
            </span>{' '}
            Automatically
          </h1>

          <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            ClipForge AI uses speech recognition, intelligent scene detection, and local AI highlights to slice your long-form videos into high-converting 9:16 short clips with animated captions.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={isAuthenticated ? '/dashboard' : '/register'}>
              <Button size="lg" variant="primary" icon={ArrowRight}>
                {isAuthenticated ? 'Go to Dashboard' : 'Start Clipping Free'}
              </Button>
            </Link>
            <Link to={isAuthenticated ? '/projects/new' : '/login'}>
              <Button size="lg" variant="secondary" icon={Video}>
                Upload Video
              </Button>
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-xs text-zinc-500">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-violet-400" />
              <span>Runs on CPU & Local RAM</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>No Cloud API Fees</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Instagram, TikTok & Shorts Ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Everything you need to scale video production
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            Built following a robust, decoupled MVC architecture with local-first AI processing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-violet-500/40 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-violet-950/60 border border-violet-800/50 flex items-center justify-center text-violet-400 mb-5">
              <Wand2 className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-white">AI Highlight Detection</h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Whisper timestamped transcriptions detect punchlines, key insights, questions, and high-energy hooks automatically.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-violet-500/40 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-indigo-950/60 border border-indigo-800/50 flex items-center justify-center text-indigo-400 mb-5">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-white">Smart 9:16 Reframe</h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Dynamically adapt landscape 16:9 recordings into vertical 9:16 mobile video with intelligent face tracking and centering.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-violet-500/40 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-purple-950/60 border border-purple-800/50 flex items-center justify-center text-purple-400 mb-5">
              <Subtitles className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg text-white">Animated Captions</h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Generate eye-catching karaoke-style highlighted words, bold social media typography, and editable subtitle timing.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

