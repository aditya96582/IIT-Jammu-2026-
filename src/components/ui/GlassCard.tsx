'use client';

import { ReactNode, HTMLAttributes } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hoverEffect?: boolean;
  glowEffect?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  hoverEffect = true,
  glowEffect = false,
  ...props
}: GlassCardProps) {
  const baseStyles = 'bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100';
  const hoverStyles = hoverEffect ? 'hover:shadow-xl hover:border-amber-200 transition-all' : '';
  const glowStyles = glowEffect ? 'shadow-lg shadow-amber-500/20' : '';

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${glowStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
