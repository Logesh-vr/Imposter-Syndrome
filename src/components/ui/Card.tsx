import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'purple' | 'cyan' | 'gold' | 'none';
}

const glowStyles: Record<string, React.CSSProperties> = {
  purple: {
    boxShadow: '0 0 24px rgba(124,58,237,0.18), inset 0 1px 0 rgba(124,58,237,0.1)',
    border: '1px solid rgba(124,58,237,0.28)',
  },
  cyan: {
    boxShadow: '0 0 24px rgba(6,182,212,0.18), inset 0 1px 0 rgba(6,182,212,0.1)',
    border: '1px solid rgba(6,182,212,0.28)',
  },
  gold: {
    boxShadow: '0 0 24px rgba(201,151,58,0.18), inset 0 1px 0 rgba(201,151,58,0.08)',
    border: '1px solid rgba(201,151,58,0.3)',
  },
  none: {
    border: '1px solid rgba(124,58,237,0.15)',
  },
};

export function Card({ children, className = '', glow = 'none' }: CardProps) {
  return (
    <div
      className={['rounded-3xl p-5', className].join(' ')}
      style={{
        background: 'linear-gradient(160deg, #130822 0%, #0c0418 100%)',
        ...glowStyles[glow],
      }}
    >
      {children}
    </div>
  );
}
