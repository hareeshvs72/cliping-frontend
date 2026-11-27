import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, LogOut, LayoutDashboard, PlusCircle, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-600/30 group-hover:shadow-violet-600/50 transition-all duration-300">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              ClipForge<span className="text-violet-500 font-extrabold ml-0.5">AI</span>
            </span>
          </div>
        </Link>

        {/* Navigation actions */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/projects/new">
                <Button size="sm" variant="primary" icon={PlusCircle}>
                  New Project
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="sm" variant="secondary" icon={LayoutDashboard}>
                  Dashboard
                </Button>
              </Link>
              <div className="h-5 w-px bg-zinc-800 mx-1 hidden sm:block" />
              <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300">
                <User className="w-3.5 h-3.5 text-violet-400" />
                <span className="font-medium max-w-[120px] truncate">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                title="Log out"
                className="p-2 text-zinc-400 hover:text-red-400 hover:bg-zinc-900 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button size="sm" variant="ghost">
                  Sign In
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm" variant="primary">
                  Get Started Free
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

