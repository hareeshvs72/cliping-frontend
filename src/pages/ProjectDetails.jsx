import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Film, Play, Sparkles, Clock, Calendar, ArrowLeft, AlertCircle, Scissors, Trash2, Download } from 'lucide-react';
import { projectService } from '../services/projectService';
import { clipService } from '../services/clipService';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import LoadingSpinner from '../components/common/LoadingSpinner';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const fetchProject = async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      setError('');
      const res = await projectService.getProjectById(id);
      setData(res);
    } catch (err) {
      if (!silent) setError(typeof err === 'string' ? err : 'Failed to load project');
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  // Auto-poll project and clips while job is processing
  useEffect(() => {
    const jobStatus = data?.latestJob?.status;
    if (!jobStatus || !['pending', 'processing'].includes(jobStatus)) {
      return;
    }

    const interval = setInterval(() => {
      fetchProject(true);
    }, 2500);

    return () => clearInterval(interval);
  }, [id, data?.latestJob?.status]);

  const handleStartProcessing = async () => {
    try {
      setProcessing(true);
      await projectService.startProcessing(id);
      await fetchProject();
    } catch (err) {
      alert(typeof err === 'string' ? err : 'Failed to trigger AI processing');
    } finally {
      setProcessing(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await projectService.deleteProject(id);
      navigate('/dashboard');
    } catch (err) {
      alert(typeof err === 'string' ? err : 'Failed to delete project');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex-1 max-w-4xl mx-auto px-4 py-12 text-center">
        <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white">Project Not Found</h2>
        <p className="mt-2 text-sm text-zinc-400">{error || 'Could not locate project details.'}</p>
        <Link to="/dashboard" className="mt-6 inline-block">
          <Button variant="secondary" icon={ArrowLeft}>
            Back to Dashboard
          </Button>
        </Link>
      </div>
    );
  }

  const { project, clips = [], latestJob } = data;

  const getVideoSrc = () => {
    if (!project.originalVideo) return '';
    const baseUrl = import.meta.env.VITE_API_URL?.replace('/api/v1', '') || 'http://localhost:5000';
    if (project.originalVideo.includes('temp')) {
      const filename = project.originalVideo.split(/\\|\//).pop();
      return `${baseUrl}/temp/${filename}`;
    }
    if (project.sourceType === 'upload' || !project.originalVideo.startsWith('http')) {
      const filename = project.originalVideo.split(/\\|\//).pop();
      return `${baseUrl}/uploads/${filename}`;
    }
    return project.originalVideo;
  };

  const getClipVideoSrc = (clip) => {
    if (clip?.processedPath) {
      const filename = clip.processedPath.split(/\\|\//).pop();
      const baseUrl = import.meta.env.VITE_API_URL?.replace('/api/v1', '') || 'http://localhost:5000';
      return `${baseUrl}/processed/${filename}`;
    }
    return '';
  };

  const handleDownloadClip = async (clipId, title) => {
    try {
      const sanitizedName = (title || 'clip').replace(/[^a-zA-Z0-9_-]/g, '_') + '.mp4';
      await clipService.downloadClip(clipId, sanitizedName);
    } catch (err) {
      window.open(clipService.getDownloadUrl(clipId), '_blank');
    }
  };

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white tracking-tight">{project.title}</h1>
              <Badge variant={project.status === 'completed' ? 'success' : project.status === 'processing' ? 'warning' : 'primary'}>
                {project.status}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Source: <span className="capitalize">{project.sourceType}</span> • Added on{' '}
              {new Date(project.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            icon={Sparkles}
            onClick={handleStartProcessing}
            isLoading={processing || project.status === 'processing'}
            disabled={project.status === 'processing'}
          >
            {project.status === 'processing' ? 'Processing...' : 'Run AI Clipping'}
          </Button>
          <button
            onClick={handleDelete}
            title="Delete project"
            className="p-2.5 text-zinc-400 hover:text-red-400 hover:bg-zinc-900 rounded-xl transition-colors cursor-pointer"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Video & Job Status section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Left: Video Player */}
        <div className="lg:col-span-2 space-y-4">
          <div className="overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 aspect-video flex items-center justify-center relative">
            <video
              src={getVideoSrc()}
              controls
              className="w-full h-full object-contain"
              preload="metadata"
            >
              Your browser does not support the video tag.
            </video>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-xs text-zinc-400 flex flex-wrap gap-6">
            <div>
              <span className="text-zinc-500 block">File Size</span>
              <span className="text-zinc-200 font-medium">
                {project.fileSize ? (project.fileSize / (1024 * 1024)).toFixed(2) + ' MB' : 'Remote'}
              </span>
            </div>
            <div>
              <span className="text-zinc-500 block">Duration</span>
              <span className="text-zinc-200 font-medium">{project.duration || 0} seconds</span>
            </div>
            <div>
              <span className="text-zinc-500 block">Format</span>
              <span className="text-zinc-200 font-medium">{project.mimeType || 'Standard MP4'}</span>
            </div>
          </div>
        </div>

        {/* Right: Job details & Pipeline */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800">
            <h3 className="font-bold text-base text-white mb-4">AI Pipeline Status</h3>

            {latestJob ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Status</span>
                  <Badge variant={latestJob.status === 'completed' ? 'success' : latestJob.status === 'processing' ? 'warning' : 'default'}>
                    {latestJob.status}
                  </Badge>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Progress</span>
                    <span>{latestJob.progress || 0}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-violet-600 transition-all duration-300 rounded-full"
                      style={{ width: `${latestJob.progress || 0}%` }}
                    />
                  </div>
                </div>

                <div className="text-xs text-zinc-400">
                  <span className="text-zinc-500 block">Current Step</span>
                  <span className="text-zinc-200 font-medium mt-0.5 block">{latestJob.currentStep}</span>
                </div>

                {latestJob.status === 'failed' && latestJob.errorMessage && (
                  <div className="p-3 rounded-xl bg-red-950/40 border border-red-800/60 text-xs text-red-300">
                    <span className="font-semibold block mb-0.5">Pipeline Error:</span>
                    {latestJob.errorMessage}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-zinc-500 leading-relaxed">
                No active processing job. Click <strong>Run AI Clipping</strong> to analyze audio with Whisper and identify viral short segments.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Generated Clips Section */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-white tracking-tight mb-6">Generated Clips ({clips.length})</h2>

        {clips.length === 0 ? (
          <div className="p-12 text-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30">
            <Scissors className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
            <h4 className="text-sm font-semibold text-zinc-300">No clips generated yet</h4>
            <p className="mt-1 text-xs text-zinc-500 max-w-sm mx-auto">
              Run the AI clipping pipeline to automatically detect conversation highlights and export 9:16 vertical shorts.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {clips.map((clip) => (
              <div key={clip._id} className="p-5 rounded-2xl bg-zinc-900/70 border border-zinc-800 hover:border-violet-600/50 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant={clip.status === 'ready' ? 'success' : 'primary'} size="sm">
                      {clip.status === 'ready' ? `Score: ${clip.highlightScore}%` : clip.status}
                    </Badge>
                    <span className="text-xs text-zinc-400 font-mono">
                      {clip.startTime}s - {clip.endTime}s ({(clip.endTime - clip.startTime).toFixed(1)}s)
                    </span>
                  </div>

                  {/* Video Preview Canvas */}
                  {clip.processedPath ? (
                    <div className="my-3 rounded-xl overflow-hidden bg-black aspect-[9/16] max-h-[340px] flex items-center justify-center border border-zinc-800">
                      <video
                        src={getClipVideoSrc(clip)}
                        controls
                        className="w-full h-full object-contain"
                        preload="metadata"
                      />
                    </div>
                  ) : (
                    <div className="my-3 rounded-xl bg-zinc-950 border border-zinc-800/80 aspect-[9/16] max-h-[220px] flex flex-col items-center justify-center p-4 text-center">
                      <LoadingSpinner size="sm" />
                      <span className="text-xs text-zinc-400 mt-2">Rendering 9:16 short...</span>
                    </div>
                  )}

                  <h4 className="font-bold text-sm text-zinc-100 line-clamp-1">{clip.title}</h4>
                  {clip.description && (
                    <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {clip.description}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">9:16 Short</span>
                  <div className="flex items-center gap-2">
                    {clip.processedPath && (
                      <Button
                        size="sm"
                        variant="secondary"
                        icon={Download}
                        onClick={() => handleDownloadClip(clip._id, clip.title)}
                      >
                        MP4
                      </Button>
                    )}
                    <Link to={`/clips/${clip._id}/edit`}>
                      <Button size="sm" variant="outline">
                        Studio
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;

