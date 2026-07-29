import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Settings, Play } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useGameStore } from '../store/gameStore';

import type { Variants } from 'framer-motion';

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 20 } },
};

export default function Home() {
  const navigate = useNavigate();
  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);

  return (
    <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-center px-6 relative overflow-hidden">

      {/* Background glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-purple-700/15 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-cyan-700/10 blur-3xl" />
      </div>

      <motion.div
        variants={animationsEnabled ? container : undefined}
        initial={animationsEnabled ? 'hidden' : undefined}
        animate={animationsEnabled ? 'show' : undefined}
        className="w-full max-w-sm flex flex-col items-center gap-10 relative z-10"
      >
        {/* Logo / Title */}
        <motion.div variants={animationsEnabled ? item : undefined} className="text-center">
          <div className="mb-6 flex items-center justify-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center shadow-2xl shadow-purple-500/30">
                <span className="text-5xl select-none">🕵️</span>
              </div>
              <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-cyan-500 rounded-full flex items-center justify-center text-xs font-bold text-black shadow-md">
                ?
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight leading-none">
            Imposter
          </h1>
          <h1 className="text-4xl font-black leading-none mt-1">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Syndrome
            </span>
          </h1>
          <p className="text-gray-500 text-sm mt-3 font-medium">
            A secret word party game
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div variants={animationsEnabled ? item : undefined} className="w-full flex flex-col gap-4">
          <Button
            size="lg"
            fullWidth
            onClick={() => navigate('/setup')}
            className="flex items-center justify-center gap-3"
          >
            <Play size={22} />
            Play
          </Button>

          <Button
            variant="ghost"
            size="lg"
            fullWidth
            onClick={() => navigate('/settings')}
            className="flex items-center justify-center gap-3"
          >
            <Settings size={20} />
            Settings
          </Button>
        </motion.div>

        {/* Footer */}
        <motion.p
          variants={animationsEnabled ? item : undefined}
          className="text-gray-700 text-xs font-medium"
        >
          Pass the phone. Find the imposter.
        </motion.p>
      </motion.div>
    </div>
  );
}
