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
      className="flex items-center justify-between w-full gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-xl"
    >
      <div>
        <p className="text-base font-medium text-white">{label}</p>
        {description && (
          <p className="text-sm text-gray-500 mt-0.5">{description}</p>
        )}
      </div>
      <div
        className={[
          'relative shrink-0 w-12 h-6.5 rounded-full transition-colors duration-200',
          checked ? 'bg-purple-600' : 'bg-white/10',
        ].join(' ')}
        style={{ height: '1.625rem' }}
      >
        <div
          className={[
            'absolute top-0.5 left-0.5 w-5.5 h-5.5 bg-white rounded-full shadow-md transition-transform duration-200',
            checked ? 'translate-x-5.5' : 'translate-x-0',
          ].join(' ')}
          style={{ width: '1.375rem', height: '1.375rem', transform: checked ? 'translateX(1.375rem)' : 'translateX(0)' }}
        />
      </div>
    </button>
  );
}
