import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';

interface ChipProps {
  label: string;
  emoji?: string;
  selected: boolean;
  onToggle: () => void;
}

export function Chip({ label, emoji, selected, onToggle }: ChipProps) {
  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);

  return (
    <motion.button
      onClick={onToggle}
      whileTap={animationsEnabled ? { scale: 0.93 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={[
        'flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 select-none',
        selected
          ? 'bg-purple-600 text-white ring-1 ring-purple-400/50 shadow-md shadow-purple-500/20'
          : 'bg-white/5 text-gray-400 border border-white/10 hover:border-purple-500/40 hover:text-gray-200',
      ].join(' ')}
    >
      {emoji && <span className="text-base leading-none">{emoji}</span>}
      <span>{label}</span>
      {selected && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="ml-0.5"
        >
          <Check size={13} strokeWidth={3} />
        </motion.span>
      )}
    </motion.button>
  );
}
