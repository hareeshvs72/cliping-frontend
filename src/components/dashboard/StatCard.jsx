import React from 'react';

const StatCard = ({ title, value, icon: Icon, description, trend }) => {
  return (
    <div className="relative overflow-hidden p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 group shadow-lg shadow-black/20">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-400">{title}</span>
        <div className="w-10 h-10 rounded-xl bg-violet-950/50 border border-violet-800/40 flex items-center justify-center text-violet-400 group-hover:scale-105 transition-transform duration-300">
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-white tracking-tight">{value}</span>
        {trend && <span className="text-xs text-emerald-400 font-semibold">{trend}</span>}
      </div>
      {description && <p className="mt-1 text-xs text-zinc-500">{description}</p>}

      {/* Decorative gradient blur */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-violet-600/10 rounded-full blur-2xl pointer-events-none group-hover:bg-violet-600/20 transition-all duration-500" />
    </div>
  );
};

export default StatCard;

