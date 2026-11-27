import React from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Sparkles, FolderOpen } from 'lucide-react';
import ProjectCard from '../projects/ProjectCard';
import Button from '../common/Button';

const RecentProjectsList = ({ projects = [], onDelete }) => {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30">
        <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-500 mb-4 border border-zinc-800">
          <FolderOpen className="w-7 h-7 text-zinc-500" />
        </div>
        <h3 className="text-base font-semibold text-zinc-200">No projects yet</h3>
        <p className="mt-1 text-sm text-zinc-500 max-w-sm">
          Upload your first long-form video or provide a direct video URL to start generating viral short-form clips.
        </p>
        <Link to="/projects/new" className="mt-6">
          <Button variant="primary" icon={PlusCircle}>
            Create First Project
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {projects.map((project) => (
        <ProjectCard key={project._id} project={project} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default RecentProjectsList;

