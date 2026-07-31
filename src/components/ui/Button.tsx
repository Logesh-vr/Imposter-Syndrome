import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary:
    // Gold-bordered primary with deep purple fill — tarot aesthetic
    'text-amber-100 font-cinzel font-semibold tracking-widest',
  secondary:
    'text-cyan-100 font-cinzel font-semibold tracking-widest',
  ghost:
    'text-purple-300 font-cinzel font-semibold tracking-widest',
  danger:
    'text-red-200 font-cinzel font-semibold tracking-widest',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs rounded-xl',
  md: 'px-6 py-3.5 text-sm rounded-2xl',
  lg: 'px-8 py-4 text-sm rounded-2xl',
};

/* Inline styles map (Tailwind can't generate dynamic colors, so we use style prop) */
const variantInlineStyles: Record<Variant, React.CSSProperties> = {
  primary: {
    background: 'linear-gradient(135deg, #3b1a6e 0%, #1e0a3c 100%)',
    border: '1px solid rgba(201,151,58,0.55)',
    boxShadow: '0 0 18px rgba(124,58,237,0.3), inset 0 1px 0 rgba(201,151,58,0.2)',
  },
  secondary: {
    background: 'linear-gradient(135deg, #0a2535 0%, #061018 100%)',
    border: '1px solid rgba(6,182,212,0.4)',
    boxShadow: '0 0 18px rgba(6,182,212,0.2)',
  },
  ghost: {
    background: 'rgba(124,58,237,0.08)',
    border: '1px solid rgba(124,58,237,0.25)',
  },
  danger: {
    background: 'linear-gradient(135deg, #3b0a0a 0%, #180305 100%)',
    border: '1px solid rgba(220,38,38,0.4)',
    boxShadow: '0 0 14px rgba(220,38,38,0.2)',
  },
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  className = '',
  disabled,
  style,
  ...props
}: ButtonProps) {
  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);

  return (
    <motion.button
      whileTap={animationsEnabled && !disabled ? { scale: 0.96 } : undefined}
      whileHover={animationsEnabled && !disabled ? { scale: 1.02 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      disabled={disabled}
      style={{ ...variantInlineStyles[variant], ...style }}
      className={[
        'tracking-wide transition-all duration-200 select-none',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/60',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        variantStyles[variant],
        sizeStyles[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </motion.button>
  );
}
