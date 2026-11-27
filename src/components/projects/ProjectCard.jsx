import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Clock, Calendar, ArrowRight, Trash2 } from 'lucide-react';
import Badge from '../common/Badge';

const ProjectCard = ({ project, onDelete }) => {
  const statusMap = {
    created: { label: 'Ready', variant: 'default' },
    processing: { label: 'Processing', variant: 'warning' },
    completed: { label: 'Completed', variant: 'success' },
    failed: { label: 'Failed', variant: 'danger' }
  };

  const currentStatus = statusMap[project.status] || { label: project.status, variant: 'default' };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="flex flex-col p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 group shadow-md hover:shadow-xl hover:shadow-violet-950/10">
      <div className="flex items-start justify-between gap-3">
        <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-300 shrink-0 group-hover:bg-violet-950 group-hover:text-violet-300 transition-colors">
          <Film className="w-5 h-5" />
        </div>
        <Badge variant={currentStatus.variant} size="sm">
          {currentStatus.label}
        </Badge>
      </div>

      <div className="mt-4 flex-1">
        <h3 className="font-semibold text-base text-zinc-100 group-hover:text-violet-300 transition-colors line-clamp-1">
          {project.title}
        </h3>
        <p className="mt-1 text-xs text-zinc-400">
          Source: <span className="capitalize">{project.sourceType}</span>
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>{formatDuration(project.duration)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>{formatDate(project.createdAt)}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <Link
          to={`/projects/${project._id}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-zinc-800/80 hover:bg-violet-600 hover:text-white text-xs font-medium text-zinc-200 transition-all cursor-pointer"
        >
          View Project
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(project._id)}
            title="Delete project"
            className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-800/80 rounded-xl transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;

