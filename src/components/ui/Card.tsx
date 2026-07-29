import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'purple' | 'cyan' | 'none';
}

export function Card({ children, className = '', glow = 'none' }: CardProps) {
  const glowStyle =
    glow === 'purple'
      ? 'ring-1 ring-purple-500/30 shadow-lg shadow-purple-500/10'
      : glow === 'cyan'
      ? 'ring-1 ring-cyan-500/30 shadow-lg shadow-cyan-500/10'
      : '';

  return (
    <div
      className={[
        'bg-[#1C1C1C] rounded-3xl p-5',
        glowStyle,
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}
