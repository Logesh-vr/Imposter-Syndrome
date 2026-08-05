import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Home, RefreshCw, Mic, MessageCircle, Users, Crown, Shuffle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useGameStore } from '../store/gameStore';

const rules = [
  { icon: Mic,           text: 'Each player says ONE word related to the category' },
  { icon: MessageCircle, text: 'Discuss and debate who sounds suspicious' },
  { icon: Users,         text: 'Vote for who you think is the Imposter' },
  { icon: Crown,         text: 'The Imposter wins if they survive the vote' },
];

export default function EndReveal() {
  const navigate = useNavigate();
  const { session, clearSession, resetSetup } = useGameStore();
  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);

  const handleNewGame = () => { clearSession(); navigate('/setup'); };
  const handleHome = () => { clearSession(); resetSetup(); navigate('/'); };

  // ── Who goes first? ─────────────────────────────────────────
  const players = session?.reveals.map((r) => r.player.name) ?? [];
  const pickRandom = useCallback(
    () => players.length > 0 ? players[Math.floor(Math.random() * players.length)] : null,
    [players.join(',')]
  );
  const [firstPlayer, setFirstPlayer] = useState<string | null>(() => pickRandom());
  const reroll = () => setFirstPlayer(pickRandom());

  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 280, damping: 22 } },
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 py-10 relative overflow-hidden"
         style={{ background: '#07030e' }}>

      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl"
             style={{ background: 'rgba(88,28,135,0.14)' }} />
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl"
             style={{ background: 'rgba(76,29,149,0.10)' }} />
      </div>

      <motion.div
        variants={animationsEnabled ? container : undefined}
        initial={animationsEnabled ? 'hidden' : undefined}
        animate={animationsEnabled ? 'show' : undefined}
        className="w-full max-w-sm flex flex-col gap-8 relative z-10"
      >
        {/* Header */}
        <motion.div variants={animationsEnabled ? item : undefined} className="text-center">

          {/* Animated tarot eye / orb */}
          <motion.div
            animate={animationsEnabled ? { scale: [1, 1.06, 1] } : undefined}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex justify-center mb-5"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{
                background: 'radial-gradient(circle, #5b21b6 0%, #1a0533 100%)',
                border: '1.5px solid #7c3aed',
                boxShadow: '0 0 30px rgba(139,92,246,0.45)',
              }}
            >
              <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
                <circle cx="20" cy="20" r="18" fill="none" stroke="#a855f7" strokeWidth="1" opacity="0.6" />
                <line x1="20" y1="4" x2="20" y2="36" stroke="#7c3aed" strokeWidth="0.8" opacity="0.5" />
                <line x1="4" y1="20" x2="36" y2="20" stroke="#7c3aed" strokeWidth="0.8" opacity="0.5" />
                <line x1="9" y1="9" x2="31" y2="31" stroke="#7c3aed" strokeWidth="0.8" opacity="0.35" />
                <line x1="31" y1="9" x2="9" y2="31" stroke="#7c3aed" strokeWidth="0.8" opacity="0.35" />
                <circle cx="20" cy="20" r="7" fill="#1a0533" stroke="#c084fc" strokeWidth="1.2" />
                <circle cx="20" cy="20" r="3.5" fill="#9333ea" />
                <circle cx="20" cy="20" r="1.5" fill="#c084fc" />
              </svg>
            </div>
          </motion.div>

          <h1 className="font-cinzel text-2xl font-bold tracking-widest" style={{ color: '#e0ccaa' }}>
            All Cards Drawn
          </h1>

          {session && (
            <div
              className="mt-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
              style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)' }}
            >
              <span className="font-cinzel text-xs tracking-widest" style={{ color: '#8b7cb3' }}>Category</span>
              <span className="font-cinzel text-xs font-bold tracking-widest" style={{ color: '#c9973a' }}>
                {session.category}
              </span>
            </div>
          )}

          <p className="text-sm mt-3 leading-relaxed" style={{ color: '#6d5a9c' }}>
            Put the phone away.<br />Now play face to face.
          </p>
        </motion.div>

        {/* Who Goes First card */}
        {firstPlayer && (
          <motion.div variants={animationsEnabled ? item : undefined}>
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #1a0a35 0%, #0d0620 100%)',
                border: '1px solid rgba(201,151,58,0.3)',
                boxShadow: '0 0 28px rgba(124,58,237,0.2)',
              }}
            >
              {/* Header */}
              <div
                className="px-4 py-3 flex items-center justify-between"
                style={{ borderBottom: '1px solid rgba(124,58,237,0.15)' }}
              >
                <span
                  className="font-cinzel text-xs font-bold tracking-widest uppercase"
                  style={{ color: '#c9973a' }}
                >
                  🎲 Who Goes First?
                </span>
                <button
                  onClick={reroll}
                  className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-all duration-150"
                  style={{
                    background: 'rgba(124,58,237,0.12)',
                    border: '1px solid rgba(124,58,237,0.25)',
                    color: '#7c3aed',
                  }}
                >
                  <Shuffle size={12} />
                  <span className="font-cinzel text-xs tracking-wide">Pick Again</span>
                </button>
              </div>

              {/* Player spotlight */}
              <div className="flex flex-col items-center justify-center gap-2 py-7 px-4">
                {/* Animated glow orb behind name */}
                <motion.div
                  key={firstPlayer}
                  initial={animationsEnabled ? { scale: 0.6, opacity: 0 } : undefined}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  className="relative flex items-center justify-center"
                >
                  <div
                    className="absolute w-24 h-24 rounded-full blur-2xl"
                    style={{ background: 'rgba(201,151,58,0.18)' }}
                  />
                  <div
                    className="relative w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      background: 'radial-gradient(circle, #3b1a6e 0%, #1a0533 100%)',
                      border: '2px solid rgba(201,151,58,0.5)',
                      boxShadow: '0 0 20px rgba(201,151,58,0.3)',
                    }}
                  >
                    <span style={{ fontSize: '1.6rem' }}>🎯</span>
                  </div>
                </motion.div>

                <motion.p
                  key={`name-${firstPlayer}`}
                  initial={animationsEnabled ? { opacity: 0, y: 8 } : undefined}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-cinzel text-xl font-bold tracking-wide text-center mt-1"
                  style={{ color: '#e0ccaa' }}
                >
                  {firstPlayer}
                </motion.p>
                <p className="font-cinzel text-xs tracking-widest" style={{ color: '#5b4d7a' }}>
                  starts the round
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Rules card */}
        <motion.div variants={animationsEnabled ? item : undefined}>
          <Card glow="purple">
            <h3
              className="font-cinzel text-sm font-bold tracking-widest mb-4"
              style={{ color: '#c9973a' }}
            >
              How to Play
            </h3>
            <div className="flex flex-col gap-4">
              {rules.map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center"
                    style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)' }}
                  >
                    <Icon size={14} style={{ color: '#a855f7' }} />
                  </div>
                  <p className="text-sm leading-snug pt-1" style={{ color: '#9d86c7' }}>{text}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div variants={animationsEnabled ? item : undefined} className="flex flex-col gap-3">
          <Button size="lg" fullWidth onClick={handleNewGame}
                  className="flex items-center justify-center gap-2">
            <RefreshCw size={17} />
            Play Again
          </Button>
          <Button size="lg" fullWidth variant="ghost" onClick={handleHome}
                  className="flex items-center justify-center gap-2">
            <Home size={17} />
            Home
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
