import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ChevronRight, Shield, Skull } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useGameStore } from '../store/gameStore';
import { useWakeLock } from '../hooks/useWakeLock';
import { useVibrate } from '../hooks/useVibrate';

type Phase = 'waiting' | 'revealing' | 'revealed' | 'passing';

export default function Reveal() {
  const navigate = useNavigate();
  const { session, advanceReveal } = useGameStore();
  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);
  const vibrate = useVibrate();

  const [phase, setPhase] = useState<Phase>('waiting');
  // Controls which face is shown (true = role face)
  const [showRole, setShowRole] = useState(false);
  // Controls the scaleX for the flip effect
  const [scaleX, setScaleX] = useState(1);

  // Keep screen awake during reveal
  useWakeLock(true);

  // Reset when player advances
  useEffect(() => {
    setPhase('waiting');
    setShowRole(false);
    setScaleX(1);
  }, [session?.currentRevealIndex]);

  // Redirect if no session (safe - after all hooks)
  useEffect(() => {
    if (!session) navigate('/');
  }, [session, navigate]);

  if (!session) return null;

  const { reveals, currentRevealIndex } = session;
  const current = reveals[currentRevealIndex];
  const isImposter = current.role === 'imposter';
  const isLastPlayer = currentRevealIndex === reveals.length - 1;

  // ── Flip animation: scaleX 1→0 (swap content) then 0→1 ──────
  const handleReveal = () => {
    if (phase !== 'waiting') return;
    vibrate(80);

    if (!animationsEnabled) {
      setShowRole(true);
      setPhase('revealed');
      return;
    }

    setPhase('revealing');
    // Phase 1: fold (scale down to 0)
    setScaleX(0);
    setTimeout(() => {
      // At mid-point: swap content
      setShowRole(true);
      // Phase 2: unfold (scale back up to 1)
      setScaleX(1);
      setTimeout(() => {
        setPhase('revealed');
      }, 220);
    }, 220);
  };

  const handleContinue = () => {
    if (phase === 'passing') return;
    setPhase('passing');
    if (isLastPlayer) {
      navigate('/end-reveal');
    } else {
      setTimeout(() => {
        advanceReveal();
      }, 300);
    }
  };

  // ── Role card content ────────────────────────────────────────
  const FrontFace = () => (
    <div className="flex flex-col items-center justify-center gap-5 h-full w-full">
      <motion.div
        animate={animationsEnabled && phase === 'waiting' ? { opacity: [0.5, 1, 0.5] } : { opacity: 1 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-600/20 to-cyan-600/20 border border-white/10 flex items-center justify-center">
          <Eye size={38} className="text-purple-400" />
        </div>
        <p className="text-gray-500 text-base font-medium">Tap to reveal your role</p>
      </motion.div>
    </div>
  );

  const RoleFace = () => {
    if (isImposter) {
      return (
        <div className="flex flex-col items-center justify-center gap-4 h-full w-full px-5 text-center">
          {/* Badge */}
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/15 border border-red-500/30">
            <Skull size={14} className="text-red-400" />
            <span className="text-red-400 font-bold text-sm tracking-widest uppercase">Imposter</span>
          </div>

          {session.mode === 'blind' ? (
            <>
              <p className="text-6xl select-none leading-none mt-1">😈</p>
              <div>
                <p className="text-2xl font-black text-white leading-tight">You are the</p>
                <p className="text-2xl font-black text-red-400 leading-tight">Imposter</p>
              </div>
              <p className="text-gray-600 text-sm mt-1">Bluff your way through!</p>
            </>
          ) : (
            <>
              <p
                className="font-black text-white tracking-tight leading-none mt-1 break-words w-full"
                style={{ fontSize: current.word.length > 12 ? '2rem' : '3rem' }}
              >
                {current.word}
              </p>
              <p className="text-gray-500 text-sm">Your word — different from crew</p>
            </>
          )}
        </div>
      );
    }

    // Crew
    return (
      <div className="flex flex-col items-center justify-center gap-4 h-full w-full px-5 text-center">
        {/* Badge */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30">
          <Shield size={14} className="text-cyan-400" />
          <span className="text-cyan-400 font-bold text-sm tracking-widest uppercase">Crew</span>
        </div>

        <p
          className="font-black text-white tracking-tight leading-none mt-1 break-words w-full"
          style={{ fontSize: current.word.length > 12 ? '2rem' : '3rem' }}
        >
          {current.word}
        </p>
        <p className="text-gray-500 text-sm">Your secret word</p>
      </div>
    );
  };

  // ── Dynamic card background based on reveal state ────────────
  const cardBg = showRole
    ? isImposter
      ? 'bg-gradient-to-br from-[#1a0a0a] to-[#1C1C1C] border-red-500/25'
      : 'bg-gradient-to-br from-[#061520] to-[#1C1C1C] border-cyan-500/25'
    : 'bg-[#1C1C1C] border-white/8';

  return (
    <div className="min-h-screen bg-[#111111] flex flex-col items-center justify-between px-5 py-10 relative overflow-hidden">

      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            background: showRole
              ? isImposter
                ? 'radial-gradient(circle, rgba(185,28,28,0.08) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(8,145,178,0.08) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(126,34,206,0.06) 0%, transparent 70%)',
          }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        />
      </div>

      {/* ── Player header ── */}
      <motion.div
        key={currentRevealIndex}
        initial={animationsEnabled ? { opacity: 0, y: -14 } : undefined}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="text-center z-10 w-full"
      >
        <p className="text-gray-500 text-sm font-medium tracking-wide">
          Player {currentRevealIndex + 1} of {reveals.length}
        </p>
        <h2 className="text-3xl font-black text-white mt-1 tracking-tight">
          {current.player.name}
        </h2>

        {/* Progress dots */}
        <div className="flex gap-2 justify-center mt-4">
          {reveals.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === currentRevealIndex ? 28 : 14,
                opacity: i > currentRevealIndex ? 0.2 : 1,
              }}
              transition={{ duration: 0.25 }}
              className={`h-1.5 rounded-full ${
                i < currentRevealIndex ? 'bg-purple-400' : i === currentRevealIndex ? 'bg-white' : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* ── Flip Card ── */}
      {/* scaleX-based flip: fold to 0, swap content, unfold to 1 */}
      <div
        className="z-10 w-full max-w-xs"
        onClick={phase === 'waiting' ? handleReveal : undefined}
        style={{ cursor: phase === 'waiting' ? 'pointer' : 'default' }}
      >
        <motion.div
          animate={{ scaleX }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.6, 1] }}
          className={`relative w-full rounded-3xl border shadow-2xl transition-colors duration-300 ${cardBg}`}
          style={{ height: '300px' }}
        >
          {showRole ? <RoleFace /> : <FrontFace />}
        </motion.div>

        {/* Subtle "tap" hint when waiting */}
        {phase === 'waiting' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 0.5 }}
            className="text-center text-gray-600 text-xs mt-3 select-none"
          >
            Tap card or button to reveal
          </motion.p>
        )}
      </div>

      {/* ── Bottom CTA ── */}
      <div className="z-10 w-full max-w-xs flex flex-col gap-3">
        <AnimatePresence mode="wait">
          {phase === 'waiting' && (
            <motion.div
              key="reveal-btn"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
            >
              <Button size="lg" fullWidth onClick={handleReveal}>
                <Eye size={18} className="mr-2 inline-block align-middle" />
                Reveal Role
              </Button>
            </motion.div>
          )}

          {phase === 'revealing' && (
            <motion.div
              key="revealing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Button size="lg" fullWidth disabled>
                Revealing…
              </Button>
            </motion.div>
          )}

          {(phase === 'revealed' || phase === 'passing') && (
            <motion.div
              key="continue-btn"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Button
                size="lg"
                fullWidth
                variant="ghost"
                onClick={handleContinue}
                disabled={phase === 'passing'}
              >
                {isLastPlayer ? (
                  'Done ✓'
                ) : (
                  <>
                    <span>Pass the phone</span>
                    <ChevronRight size={18} className="ml-1.5 inline-block align-middle" />
                  </>
                )}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next player hint */}
        <AnimatePresence>
          {phase === 'revealed' && !isLastPlayer && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-gray-600 text-sm"
            >
              Next:{' '}
              <span className="text-gray-400 font-medium">
                {reveals[currentRevealIndex + 1]?.player.name}
              </span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
