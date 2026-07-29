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
    'bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-lg shadow-purple-500/25 hover:from-purple-500 hover:to-purple-400',
  secondary:
    'bg-gradient-to-r from-cyan-600 to-cyan-500 text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-500 hover:to-cyan-400',
  ghost:
    'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:text-white',
  danger:
    'bg-gradient-to-r from-red-700 to-red-600 text-white shadow-lg shadow-red-500/20 hover:from-red-600 hover:to-red-500',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm rounded-xl',
  md: 'px-6 py-3.5 text-base rounded-2xl',
  lg: 'px-8 py-4 text-lg rounded-2xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);

  return (
    <motion.button
      whileTap={animationsEnabled && !disabled ? { scale: 0.96 } : undefined}
      whileHover={animationsEnabled && !disabled ? { scale: 1.02 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      disabled={disabled}
      className={[
        'font-semibold tracking-wide transition-colors duration-200 select-none',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]',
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
