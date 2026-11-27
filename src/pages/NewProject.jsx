import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, Link as LinkIcon, Film, AlertCircle, CheckCircle2, X } from 'lucide-react';
import { projectService } from '../services/projectService';
import Button from '../components/common/Button';

const NewProject = () => {
  const [sourceType, setSourceType] = useState('upload'); // 'upload' | 'url'
  const [title, setTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 200MB)
      if (file.size > 200 * 1024 * 1024) {
        setError('Video file exceeds maximum allowed size of 200MB');
        setSelectedFile(null);
        return;
      }

      // Automatically suggest title if empty
      if (!title) {
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
        setTitle(cleanName);
      }

      setSelectedFile(file);
      setError('');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.size > 200 * 1024 * 1024) {
        setError('Video file exceeds maximum allowed size of 200MB');
        return;
      }
      if (!title) {
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
        setTitle(cleanName);
      }
      setSelectedFile(file);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Please provide a project title');
      return;
    }

    if (sourceType === 'upload' && !selectedFile) {
      setError('Please select a video file to upload');
      return;
    }

    if (sourceType === 'url' && !videoUrl.trim()) {
      setError('Please provide a valid direct video URL');
      return;
    }

    try {
      setIsUploading(true);
      setUploadProgress(0);

      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('sourceType', sourceType);

      if (sourceType === 'upload') {
        formData.append('video', selectedFile);
      } else {
        formData.append('videoUrl', videoUrl.trim());
      }

      const createdProject = await projectService.createProject(formData, (percent) => {
        setUploadProgress(percent);
      });

      navigate(`/projects/${createdProject._id}`);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Failed to create project. Please try again.');
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Create New Project</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Upload a long-form video or provide an authorized video URL to start clipping.
        </p>
      </div>

      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/30">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-950/50 border border-red-800/60 flex items-center gap-3 text-sm text-red-300">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Source Type Selector Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-zinc-950 border border-zinc-800/80 mb-6">
          <button
            type="button"
            onClick={() => {
              setSourceType('upload');
              setError('');
            }}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              sourceType === 'upload'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <UploadCloud className="w-4 h-4" />
            Upload File
          </button>
          <button
            type="button"
            onClick={() => {
              setSourceType('url');
              setError('');
            }}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              sourceType === 'url'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <LinkIcon className="w-4 h-4" />
            Direct Video URL
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Title */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-2">Project Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Podcast Episode 42 Highlights"
              className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors"
            />
          </div>

          {/* Upload Dropzone */}
          {sourceType === 'upload' ? (
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-2">Video File</label>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/quicktime,video/x-msvideo,video/x-matroska,video/webm"
                onChange={handleFileChange}
                className="hidden"
              />

              {!selectedFile ? (
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-zinc-800 hover:border-violet-500/50 hover:bg-zinc-950/50 rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 group-hover:border-violet-600/40 flex items-center justify-center text-zinc-400 group-hover:text-violet-400 mx-auto mb-4 transition-colors">
                    <UploadCloud className="w-7 h-7" />
                  </div>
                  <p className="text-sm font-semibold text-zinc-200">
                    Click to upload or drag & drop video
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-500">
                    MP4, MOV, MKV, AVI, WEBM up to 200MB (Local processing)
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-10 h-10 rounded-lg bg-violet-950/60 border border-violet-800/50 flex items-center justify-center text-violet-400 shrink-0">
                      <Film className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-medium text-zinc-100 truncate">{selectedFile.name}</p>
                      <p className="text-xs text-zinc-500">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    disabled={isUploading}
                    className="p-1.5 text-zinc-500 hover:text-red-400 rounded-lg hover:bg-zinc-900 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-2">Video URL (YouTube or Direct MP4)</label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://youtu.be/... or https://example.com/video.mp4"
                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors"
              />
              <p className="mt-2 text-xs text-zinc-500">
                Supports YouTube links and publicly accessible direct video URLs. The AI engine will automatically download the media stream into local storage for processing.
              </p>
            </div>
          )}

          {/* Upload Progress Bar */}
          {isUploading && (
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-zinc-400">Uploading video to local studio...</span>
                <span className="text-violet-400">{uploadProgress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all duration-300 rounded-full"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isUploading}
              disabled={isUploading || (!selectedFile && !videoUrl)}
              className="w-full sm:w-auto"
            >
              {isUploading ? `Uploading (${uploadProgress}%)` : 'Create Project'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewProject;

