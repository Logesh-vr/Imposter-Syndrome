import React from 'react';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
}

export function Toggle({ checked, onChange, label, description }: ToggleProps) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center justify-between w-full gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/60 rounded-xl"
    >
      <div>
        <p className="font-cinzel text-sm font-semibold tracking-wide" style={{ color: '#e0ccaa' }}>
          {label}
        </p>
        {description && (
          <p className="text-xs mt-0.5" style={{ color: '#6d5a9c' }}>{description}</p>
        )}
      </div>

      {/* Track */}
      <div
        className="relative shrink-0 w-12 rounded-full transition-all duration-250"
        style={{
          height: '1.625rem',
          background: checked
            ? 'linear-gradient(90deg, #5b21b6, #7c3aed)'
            : 'rgba(255,255,255,0.08)',
          border: checked ? '1px solid rgba(168,85,247,0.5)' : '1px solid rgba(255,255,255,0.1)',
          boxShadow: checked ? '0 0 10px rgba(124,58,237,0.35)' : 'none',
        }}
      >
        {/* Knob */}
        <div
          className="absolute top-0.5 bg-white rounded-full shadow-md transition-transform duration-200"
          style={{
            width: '1.25rem',
            height: '1.25rem',
            left: '0.1875rem',
            transform: checked ? 'translateX(1.375rem)' : 'translateX(0)',
          }}
        />
      </div>
    </button>
  );
}
