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
      className="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs transition-all duration-200 select-none font-cinzel tracking-wide"
      style={selected ? {
        background: 'linear-gradient(135deg, #3b1a6e 0%, #1e0a3c 100%)',
        border: '1px solid rgba(201,151,58,0.5)',
        color: '#e0ccaa',
        boxShadow: '0 0 14px rgba(124,58,237,0.25)',
      } : {
        background: 'rgba(124,58,237,0.07)',
        border: '1px solid rgba(124,58,237,0.2)',
        color: '#6d5a9c',
      }}
    >
      {emoji && <span className="text-sm leading-none">{emoji}</span>}
      <span>{label}</span>
      {selected && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="ml-0.5"
        >
          <Check size={11} strokeWidth={3} style={{ color: '#c9973a' }} />
        </motion.span>
      )}
    </motion.button>
  );
}
