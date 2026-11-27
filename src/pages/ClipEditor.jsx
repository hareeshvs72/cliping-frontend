import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  RefreshCw,
  Save,
  Subtitles,
  Sliders,
  AlertCircle,
  Plus,
  Trash2,
  Smartphone,
  Square,
  Monitor
} from 'lucide-react';
import { clipService } from '../services/clipService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import LoadingSpinner from '../components/common/LoadingSpinner';

const ClipEditor = () => {
  const { clipId } = useParams();

  const [clip, setClip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [title, setTitle] = useState('');
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(15);
  const [aspectRatio, setAspectRatio] = useState('9:16');
  const [captionStyle, setCaptionStyle] = useState('bold');
  const [subtitles, setSubtitles] = useState([]);
  const [error, setError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const fetchClip = async () => {
    try {
      const data = await clipService.getClipById(clipId);
      setClip(data);
      setTitle(data.title || '');
      setStartTime(data.startTime || 0);
      setEndTime(data.endTime || 15);
      setAspectRatio(data.aspectRatio || '9:16');
      setCaptionStyle(data.captionSettings?.style || 'bold');
      setSubtitles(data.subtitles || []);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Failed to load clip details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClip();
  }, [clipId]);

  // Status polling when clip is rendering
  useEffect(() => {
    let interval;
    if (clip?.status === 'rendering') {
      interval = setInterval(async () => {
        try {
          const fresh = await clipService.getClipById(clipId);
          if (fresh.status !== 'rendering') {
            setClip(fresh);
            setRegenerating(false);
            clearInterval(interval);
          }
        } catch (e) {
          // ignore
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [clip?.status, clipId]);

  const handleSave = async () => {
    try {
      setSaving(true);
      setError('');
      const updated = await clipService.updateClip(clipId, {
        title,
        startTime: parseFloat(startTime),
        endTime: parseFloat(endTime),
        aspectRatio,
        captionSettings: {
          style: captionStyle
        },
        subtitles
      });
      setClip(updated);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Failed to update clip');
    } finally {
      setSaving(false);
    }
  };

  const handleRegenerate = async () => {
    try {
      setRegenerating(true);
      await handleSave();
      const res = await clipService.regenerateClip(clipId);
      setClip(res);
    } catch (err) {
      alert(typeof err === 'string' ? err : 'Failed to queue clip regeneration');
      setRegenerating(false);
    }
  };

  const handleDownload = async () => {
    try {
      const sanitizedName = (clip?.title || 'clip').replace(/[^a-zA-Z0-9_-]/g, '_') + '.mp4';
      await clipService.downloadClip(clipId, sanitizedName);
    } catch (err) {
      // Fallback to direct URL window opening if blob download fails
      window.open(clipService.getDownloadUrl(clipId), '_blank');
    }
  };

  const handleSubtitleChange = (index, field, value) => {
    const updated = [...subtitles];
    updated[index] = { ...updated[index], [field]: value };
    setSubtitles(updated);
  };

  const handleAddSubtitle = () => {
    const lastSub = subtitles[subtitles.length - 1];
    const newStart = lastSub ? Math.round((lastSub.end + 0.5) * 10) / 10 : 0.0;
    setSubtitles([...subtitles, { start: newStart, end: newStart + 3.0, text: 'New caption line' }]);
  };

  const handleDeleteSubtitle = (index) => {
    setSubtitles(subtitles.filter((_, i) => i !== index));
  };

  const getVideoSrc = () => {
    if (clip?.processedPath) {
      const filename = clip.processedPath.split(/\\|\//).pop();
      const baseUrl = import.meta.env.VITE_API_URL?.replace('/api/v1', '') || 'http://localhost:5000';
      return `${baseUrl}/processed/${filename}`;
    }
    return '';
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error && !clip) {
    return (
      <div className="flex-1 max-w-4xl mx-auto px-4 py-12 text-center">
        <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white">Clip Not Found</h2>
        <p className="mt-2 text-sm text-zinc-400">{error}</p>
        <Link to="/dashboard" className="mt-6 inline-block">
          <Button variant="secondary" icon={ArrowLeft}>
            Back to Dashboard
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <Link
            to={clip?.projectId ? `/projects/${clip.projectId}` : '/dashboard'}
            className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Studio Clip Editor</h1>
              <Badge variant={clip?.status === 'ready' ? 'success' : clip?.status === 'rendering' ? 'warning' : 'default'}>
                {clip?.status === 'ready' ? 'Rendered' : clip?.status}
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">
              Customize timing, 9:16 mobile framing, and burned animated captions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            icon={RefreshCw}
            onClick={handleRegenerate}
            isLoading={regenerating || clip?.status === 'rendering'}
            disabled={regenerating || clip?.status === 'rendering'}
          >
            {clip?.status === 'rendering' ? 'Rendering...' : 'Regenerate Video'}
          </Button>
          <Button variant="outline" size="sm" icon={Download} onClick={handleDownload}>
            Download MP4
          </Button>
          <Button variant="primary" size="sm" icon={Save} onClick={handleSave} isLoading={saving}>
            {saveSuccess ? 'Saved!' : 'Save Settings'}
          </Button>
        </div>
      </div>

      {error && (
        <div className="mt-6 p-4 rounded-xl bg-red-950/50 border border-red-800/60 flex items-center gap-3 text-sm text-red-300">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        {/* Left: Video Preview Canvas */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div
            className={`bg-black rounded-3xl border-4 border-zinc-800 overflow-hidden shadow-2xl relative flex flex-col items-center justify-center transition-all ${
              aspectRatio === '9:16'
                ? 'w-[280px] h-[498px] sm:w-[310px] sm:h-[550px]'
                : aspectRatio === '1:1'
                ? 'w-[320px] h-[320px]'
                : 'w-[400px] h-[225px]'
            }`}
          >
            {clip?.processedPath ? (
              <video
                key={clip.processedPath}
                src={getVideoSrc()}
                controls
                className="w-full h-full object-cover"
                preload="metadata"
              />
            ) : (
              <div className="p-6 text-center">
                <Sliders className="w-10 h-10 text-violet-500 mx-auto mb-3" />
                <h4 className="text-sm font-semibold text-zinc-200">Mobile Frame Preview</h4>
                <p className="mt-1 text-xs text-zinc-500">
                  {startTime}s — {endTime}s ({(endTime - startTime).toFixed(1)}s)
                </p>
              </div>
            )}

            {/* Visual Live Caption Overlay Preview */}
            <div className="absolute bottom-12 inset-x-4 pointer-events-none text-center">
              <div
                className={`inline-block px-3 py-1.5 rounded-lg backdrop-blur-sm transition-all ${
                  captionStyle === 'highlight'
                    ? 'bg-black/75 border border-violet-500/50 text-yellow-300 font-extrabold uppercase tracking-wide text-xs sm:text-sm drop-shadow-md'
                    : captionStyle === 'bold'
                    ? 'bg-black/60 text-white font-extrabold text-xs sm:text-sm tracking-tight drop-shadow'
                    : captionStyle === 'classic'
                    ? 'bg-transparent text-white font-medium text-xs drop-shadow-lg'
                    : 'bg-zinc-900/90 text-zinc-200 font-normal text-[11px] border border-zinc-800'
                }`}
              >
                {subtitles[0]?.text || title || 'Sample Caption Text'}
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs text-zinc-500">
            Aspect Ratio: <span className="text-zinc-300 font-medium">{aspectRatio}</span>
          </p>
        </div>

        {/* Right: Controls, Caption Styles & Subtitle Editor */}
        <div className="lg:col-span-7 space-y-6">
          {/* General Timing & Framing Card */}
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-5">
            <h3 className="font-bold text-sm text-zinc-200 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-violet-400" />
              Timing & Framing
            </h3>

            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Clip Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-zinc-100 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">Start Time (sec)</label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={startTime}
                  onChange={(e) => setStartTime(parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-zinc-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">End Time (sec)</label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={endTime}
                  onChange={(e) => setEndTime(parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-zinc-100 outline-none"
                />
              </div>
            </div>

            {/* Aspect Ratio Selector */}
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-2">Target Aspect Ratio</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: '9:16', name: '9:16 Vertical', desc: 'Reels / Shorts', icon: Smartphone },
                  { id: '1:1', name: '1:1 Square', desc: 'Feed Post', icon: Square },
                  { id: '16:9', name: '16:9 Landscape', desc: 'YouTube', icon: Monitor }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAspectRatio(item.id)}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      aspectRatio === item.id
                        ? 'border-violet-500 bg-violet-950/40 text-violet-200 shadow-md'
                        : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700 text-zinc-400'
                    }`}
                  >
                    <item.icon className="w-4 h-4 mb-0.5" />
                    <span className="text-xs font-bold text-zinc-100">{item.name}</span>
                    <span className="text-[10px] text-zinc-500">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Caption Style Selector */}
            <div>
              <label className="block text-xs font-semibold text-zinc-400 mb-2">Caption Typography Style</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'bold', name: 'Bold Social', desc: 'High-contrast punchy' },
                  { id: 'highlight', name: 'Karaoke', desc: 'Word glow highlight' },
                  { id: 'classic', name: 'Classic', desc: 'Clean film subtitles' },
                  { id: 'minimal', name: 'Minimal', desc: 'Understated bottom bar' }
                ].map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setCaptionStyle(style.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      captionStyle === style.id
                        ? 'border-violet-500 bg-violet-950/40 text-violet-200'
                        : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700 text-zinc-400'
                    }`}
                  >
                    <span className="block text-xs font-bold text-white capitalize">{style.name}</span>
                    <span className="block text-[10px] text-zinc-500 mt-0.5">{style.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Subtitles Text & Timestamp Editor Card */}
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm text-zinc-200 flex items-center gap-2">
                <Subtitles className="w-4 h-4 text-violet-400" />
                Subtitles & Transcripts ({subtitles.length} lines)
              </h3>
              <Button size="sm" variant="outline" icon={Plus} onClick={handleAddSubtitle}>
                Add Line
              </Button>
            </div>

            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {subtitles.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center py-6">
                  No subtitles generated for this range. Click "Add Line" to add captions.
                </p>
              ) : (
                subtitles.map((sub, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center gap-3"
                  >
                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={sub.start}
                        onChange={(e) => handleSubtitleChange(idx, 'start', parseFloat(e.target.value) || 0)}
                        className="w-16 px-2 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 text-center outline-none"
                        title="Start time (sec)"
                      />
                      <span className="text-zinc-600 text-xs">→</span>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={sub.end}
                        onChange={(e) => handleSubtitleChange(idx, 'end', parseFloat(e.target.value) || 0)}
                        className="w-16 px-2 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 text-center outline-none"
                        title="End time (sec)"
                      />
                    </div>
                    <input
                      type="text"
                      value={sub.text}
                      onChange={(e) => handleSubtitleChange(idx, 'text', e.target.value)}
                      className="flex-1 w-full px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-100 outline-none focus:border-violet-500"
                    />
                    <button
                      type="button"
                      onClick={() => handleDeleteSubtitle(idx)}
                      title="Delete line"
                      className="p-1.5 text-zinc-500 hover:text-red-400 rounded-lg hover:bg-zinc-900 transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClipEditor;
