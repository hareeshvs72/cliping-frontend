import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Film, Scissors, Cpu, PlusCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { projectService } from '../services/projectService';
import StatCard from '../components/dashboard/StatCard';
import RecentProjectsList from '../components/dashboard/RecentProjectsList';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Dashboard = () => {
  const [statsData, setStatsData] = useState({
    stats: { totalProjects: 0, totalClips: 0, activeJobsCount: 0 },
    recentProjects: [],
    activeJobs: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await projectService.getDashboardStats();
      setStatsData(data);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project and all its clips?')) {
      return;
    }
    try {
      await projectService.deleteProject(id);
      await fetchStats();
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

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-zinc-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Studio Dashboard</h1>
          <p className="mt-1 text-sm text-zinc-400">Monitor your AI video clipping jobs and manage projects</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={fetchStats} icon={RefreshCw}>
            Refresh
          </Button>
          <Link to="/projects/new">
            <Button variant="primary" size="md" icon={PlusCircle}>
              New Project
            </Button>
          </Link>
        </div>
      </div>

      {error && (
        <div className="mt-6 p-4 rounded-xl bg-red-950/40 border border-red-800/60 flex items-center gap-3 text-sm text-red-300">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8">
        <StatCard
          title="Total Projects"
          value={statsData.stats.totalProjects}
          icon={Film}
          description="Source videos uploaded or linked"
        />
        <StatCard
          title="Generated Clips"
          value={statsData.stats.totalClips}
          icon={Scissors}
          description="AI-extracted 9:16 vertical shorts"
        />
        <StatCard
          title="Active Processing"
          value={statsData.stats.activeJobsCount}
          icon={Cpu}
          description="Pipelines currently running"
        />
      </div>

      {/* Recent Projects Section */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white tracking-tight">Recent Projects</h2>
          {statsData.recentProjects.length > 0 && (
            <Link to="/projects/new" className="text-xs font-semibold text-violet-400 hover:text-violet-300">
              + Upload Another
            </Link>
          )}
        </div>

        <RecentProjectsList projects={statsData.recentProjects} onDelete={handleDeleteProject} />
      </div>
    </div>
  );
};

export default Dashboard;

