import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', style, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="font-cinzel text-xs tracking-widest uppercase" style={{ color: '#4a3a6a' }}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={['w-full rounded-2xl px-4 py-3 text-sm', 'focus:outline-none transition-all duration-200', className].join(' ')}
          style={{
            background: 'rgba(124,58,237,0.07)',
            border: error ? '1px solid rgba(220,38,38,0.6)' : '1px solid rgba(124,58,237,0.25)',
            color: '#e0ccaa',
            /* placeholder handled below via CSS variables trick */
            ...style,
          }}
          {...props}
        />
        {error && <p className="font-cinzel text-xs" style={{ color: '#f87171' }}>{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
