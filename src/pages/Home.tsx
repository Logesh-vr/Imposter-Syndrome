import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Settings, Play } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useGameStore } from '../store/gameStore';

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.14 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 240, damping: 22 } },
};

/* Decorative tarot-inspired SVG emblem for the home screen */
function TarotEmblem() {
  return (
    <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
      <defs>
        <radialGradient id="emb" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b21b6" />
          <stop offset="100%" stopColor="#1a0533" />
        </radialGradient>
        <filter id="eglow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Outer ring */}
      <circle cx="60" cy="60" r="56" fill="url(#emb)" stroke="#7c3aed" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="#a855f7" strokeWidth="0.6" opacity="0.5" />

      {/* Eight-pointed star */}
      <g stroke="#c084fc" strokeWidth="0.9" opacity="0.65" fill="none">
        <line x1="60" y1="16" x2="60" y2="104" />
        <line x1="16" y1="60" x2="104" y2="60" />
        <line x1="30" y1="30" x2="90" y2="90" />
        <line x1="90" y1="30" x2="30" y2="90" />
      </g>

      {/* Diamond */}
      <path d="M60,24 L96,60 L60,96 L24,60 Z" fill="none" stroke="#7c3aed" strokeWidth="1" opacity="0.5" />

      {/* Golden wand */}
      <line x1="60" y1="16" x2="60" y2="44" stroke="#c9973a" strokeWidth="2" filter="url(#eglow)" />
      <polygon points="60,10 55,22 65,22" fill="#c9973a" filter="url(#eglow)" />
      <line x1="50" y1="28" x2="70" y2="28" stroke="#c9973a" strokeWidth="1.2" opacity="0.8" />
      <line x1="53" y1="35" x2="67" y2="35" stroke="#c9973a" strokeWidth="1" opacity="0.6" />

      {/* Center orb */}
      <circle cx="60" cy="60" r="12" fill="#1a0533" stroke="#a855f7" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="6" fill="#9333ea" filter="url(#eglow)" />
      <circle cx="60" cy="60" r="2.5" fill="#c084fc" />

      {/* Corner dots */}
      <circle cx="60" cy="10" r="2" fill="#7c3aed" opacity="0.7" />
      <circle cx="60" cy="110" r="2" fill="#7c3aed" opacity="0.7" />
      <circle cx="10" cy="60" r="2" fill="#7c3aed" opacity="0.7" />
      <circle cx="110" cy="60" r="2" fill="#7c3aed" opacity="0.7" />
    </svg>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
      style={{ background: '#07030e' }}
    >
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full blur-3xl"
             style={{ background: 'rgba(88,28,135,0.15)' }} />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full blur-3xl"
             style={{ background: 'rgba(76,29,149,0.12)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl"
             style={{ background: 'rgba(124,58,237,0.06)' }} />
      </div>

      <motion.div
        variants={animationsEnabled ? container : undefined}
        initial={animationsEnabled ? 'hidden' : undefined}
        animate={animationsEnabled ? 'show' : undefined}
        className="w-full max-w-xs flex flex-col items-center gap-10 relative z-10"
      >
        {/* Emblem + Title */}
        <motion.div variants={animationsEnabled ? item : undefined} className="text-center">
          {/* Tarot emblem */}
          <div className="flex justify-center mb-6">
            <motion.div
              animate={animationsEnabled ? { rotate: [0, 2, -2, 0] } : undefined}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="drop-shadow-2xl"
              style={{ filter: 'drop-shadow(0 0 24px rgba(139,92,246,0.5))' }}
            >
              <TarotEmblem />
            </motion.div>
          </div>

          {/* Title */}
          <h1
            className="font-cinzel text-4xl font-bold tracking-widest leading-tight"
            style={{ color: '#c9973a' }}
          >
            IMPOSTER
          </h1>
          <h1
            className="font-cinzel text-4xl font-bold tracking-widest leading-tight mt-0.5"
            style={{
              background: 'linear-gradient(135deg, #c084fc 0%, #a855f7 50%, #7c3aed 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            SYNDROME
          </h1>

          {/* Decorative rule */}
          <div className="flex items-center justify-center gap-3 mt-3">
            <div className="h-px w-8" style={{ background: 'rgba(124,58,237,0.5)' }} />
            <span className="font-cinzel text-xs tracking-widest" style={{ color: '#6d5a9c' }}>
              The Art of Deception
            </span>
            <div className="h-px w-8" style={{ background: 'rgba(124,58,237,0.5)' }} />
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div variants={animationsEnabled ? item : undefined} className="w-full flex flex-col gap-4">
          <Button size="lg" fullWidth onClick={() => navigate('/setup')}
                  className="flex items-center justify-center gap-3">
            <Play size={20} />
            Begin the Ritual
          </Button>

          <Button variant="ghost" size="lg" fullWidth onClick={() => navigate('/settings')}
                  className="flex items-center justify-center gap-3">
            <Settings size={18} />
            Settings
          </Button>
        </motion.div>

        {/* Footer */}
        <motion.p
          variants={animationsEnabled ? item : undefined}
          className="font-cinzel text-xs tracking-widest text-center"
          style={{ color: '#4a3a6a' }}
        >
          Pass the phone &middot; Find the imposter
        </motion.p>
      </motion.div>
    </div>
  );
}
