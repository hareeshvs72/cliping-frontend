import React from 'react';

const Badge = ({ children, variant = 'default', size = 'sm', className = '' }) => {
  const variants = {
    default: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    primary: 'bg-violet-950/70 text-violet-300 border-violet-800/50',
    success: 'bg-emerald-950/70 text-emerald-300 border-emerald-800/50',
    warning: 'bg-amber-950/70 text-amber-300 border-amber-800/50',
    danger: 'bg-rose-950/70 text-rose-300 border-rose-800/50',
    info: 'bg-blue-950/70 text-blue-300 border-blue-800/50'
  };

  const sizes = {
    sm: 'text-xs px-2.5 py-0.5',
    md: 'text-sm px-3 py-1'
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${variants[variant] || variants.default} ${sizes[size] || sizes.sm} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;

