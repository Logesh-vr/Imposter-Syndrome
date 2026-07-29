import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Home, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useGameStore } from '../store/gameStore';

const rules = [
  { icon: '🎙️', text: 'Each player says ONE word related to the category' },
  { icon: '💬', text: 'Discuss and debate who sounds suspicious' },
  { icon: '🗳️', text: 'Vote for who you think is the Imposter' },
  { icon: '🎭', text: 'The Imposter wins if they survive the vote!' },
];

export default function EndReveal() {
  const navigate = useNavigate();
  const { session, clearSession, resetSetup } = useGameStore();
  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);

  const handleNewGame = () => {
    clearSession();
    navigate('/setup');
  };

  const handleHome = () => {
    clearSession();
    resetSetup();
    navigate('/');
  };

  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 280, damping: 22 } },
  };

  return (
    <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center px-5 py-10 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-purple-700/12 blur-3xl" />
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-cyan-700/10 blur-3xl" />
      </div>

      <motion.div
        variants={animationsEnabled ? container : undefined}
        initial={animationsEnabled ? 'hidden' : undefined}
        animate={animationsEnabled ? 'show' : undefined}
        className="w-full max-w-sm flex flex-col gap-8 relative z-10"
      >
        {/* Header */}
        <motion.div variants={animationsEnabled ? item : undefined} className="text-center">
          <motion.div
            animate={animationsEnabled ? { scale: [1, 1.08, 1] } : undefined}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-6xl mb-4 select-none"
          >
            🎭
          </motion.div>
          <h1 className="text-3xl font-black text-white">Everyone is ready!</h1>
          {session && (
            <div className="mt-3 inline-flex items-center gap-2 bg-white/5 border border-white/8 rounded-full px-4 py-1.5">
              <span className="text-gray-400 text-sm">Category:</span>
              <span className="text-white text-sm font-semibold">{session.category}</span>
            </div>
          )}
          <p className="text-gray-500 text-sm mt-3 leading-relaxed">
            Put the phone away.<br/>Now play face to face!
          </p>
        </motion.div>

        {/* Rules */}
        <motion.div variants={animationsEnabled ? item : undefined}>
          <Card glow="purple">
            <h3 className="text-white font-bold text-base mb-4">How to Play</h3>
            <div className="flex flex-col gap-4">
              {rules.map((rule, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-2xl leading-none shrink-0">{rule.icon}</span>
                  <p className="text-gray-400 text-sm leading-snug">{rule.text}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div variants={animationsEnabled ? item : undefined} className="flex flex-col gap-3">
          <Button size="lg" fullWidth onClick={handleNewGame} className="flex items-center justify-center gap-2">
            <RefreshCw size={18} />
            Play Again
          </Button>
          <Button size="lg" fullWidth variant="ghost" onClick={handleHome} className="flex items-center justify-center gap-2">
            <Home size={18} />
            Home
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
