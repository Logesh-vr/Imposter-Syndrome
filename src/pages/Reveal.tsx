import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useGameStore } from '../store/gameStore';
import { useWakeLock } from '../hooks/useWakeLock';
import { useVibrate } from '../hooks/useVibrate';

type Phase = 'waiting' | 'revealing' | 'revealed' | 'passing';

/* ─── Tarot card back SVG ─────────────────────────────────── */
function TarotCardBack() {
  return (
    <svg
      viewBox="0 0 200 320"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="tbg" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#3b0764" />
          <stop offset="100%" stopColor="#0a0318" />
        </radialGradient>
        <filter id="tglow">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Card BG */}
      <rect width="200" height="320" rx="10" fill="url(#tbg)" />

      {/* Outer border */}
      <rect x="5" y="5" width="190" height="310" rx="8"
            fill="none" stroke="#9333ea" strokeWidth="1.5" />
      {/* Inner border */}
      <rect x="14" y="14" width="172" height="292" rx="6"
            fill="none" stroke="#7c3aed" strokeWidth="0.6" opacity="0.6" />

      {/* ── Corner brackets ── */}
      {/* TL */}
      <path d="M14,40 L14,14 L40,14" fill="none" stroke="#a855f7" strokeWidth="1.3" />
      <circle cx="14" cy="14" r="2.5" fill="#c084fc" />
      <circle cx="40" cy="14" r="1.2" fill="#7c3aed" opacity="0.7" />
      <circle cx="14" cy="40" r="1.2" fill="#7c3aed" opacity="0.7" />

      {/* TR */}
      <path d="M186,40 L186,14 L160,14" fill="none" stroke="#a855f7" strokeWidth="1.3" />
      <circle cx="186" cy="14" r="2.5" fill="#c084fc" />
      <circle cx="160" cy="14" r="1.2" fill="#7c3aed" opacity="0.7" />
      <circle cx="186" cy="40" r="1.2" fill="#7c3aed" opacity="0.7" />

      {/* BL */}
      <path d="M14,280 L14,306 L40,306" fill="none" stroke="#a855f7" strokeWidth="1.3" />
      <circle cx="14" cy="306" r="2.5" fill="#c084fc" />
      <circle cx="40" cy="306" r="1.2" fill="#7c3aed" opacity="0.7" />
      <circle cx="14" cy="280" r="1.2" fill="#7c3aed" opacity="0.7" />

      {/* BR */}
      <path d="M186,280 L186,306 L160,306" fill="none" stroke="#a855f7" strokeWidth="1.3" />
      <circle cx="186" cy="306" r="2.5" fill="#c084fc" />
      <circle cx="160" cy="306" r="1.2" fill="#7c3aed" opacity="0.7" />
      <circle cx="186" cy="280" r="1.2" fill="#7c3aed" opacity="0.7" />

      {/* ── Top label ── */}
      <text x="100" y="34" textAnchor="middle" fontSize="8" fontFamily="Georgia, serif"
            fill="#c084fc" letterSpacing="4" opacity="0.9">· XXI ·</text>

      {/* Top edge dots */}
      <circle cx="50" cy="27" r="1.5" fill="#7c3aed" opacity="0.7" />
      <circle cx="64" cy="27" r="1" fill="#6d28d9" opacity="0.5" />
      <circle cx="136" cy="27" r="1" fill="#6d28d9" opacity="0.5" />
      <circle cx="150" cy="27" r="1.5" fill="#7c3aed" opacity="0.7" />

      {/* ── Golden Wand / Arrow ── */}
      {/* Shaft */}
      <line x1="100" y1="55" x2="100" y2="108" stroke="#c9973a" strokeWidth="1.8" filter="url(#tglow)" />
      {/* Arrowhead */}
      <polygon points="100,46 95,58 105,58" fill="#c9973a" filter="url(#tglow)" />
      {/* Tail flare */}
      <path d="M97,106 L100,115 L103,106" fill="#c9973a" opacity="0.65" />
      {/* Cross bars — tapering */}
      <line x1="87" y1="70" x2="113" y2="70" stroke="#c9973a" strokeWidth="1.2" opacity="0.85" />
      <line x1="91" y1="81" x2="109" y2="81" stroke="#c9973a" strokeWidth="1" opacity="0.65" />
      <line x1="95" y1="93" x2="105" y2="93" stroke="#c9973a" strokeWidth="0.8" opacity="0.45" />

      {/* ── Central ring system ── */}
      <circle cx="100" cy="178" r="56" fill="none" stroke="#5b21b6" strokeWidth="1" opacity="0.55" />
      <circle cx="100" cy="178" r="47" fill="none" stroke="#7c3aed" strokeWidth="0.8" opacity="0.6" />
      <circle cx="100" cy="178" r="37" fill="none" stroke="#9333ea" strokeWidth="1" opacity="0.7" />

      {/* Eight-pointed star lines */}
      <g opacity="0.55" stroke="#a855f7" strokeWidth="0.8" fill="none">
        <line x1="100" y1="145" x2="100" y2="211" />
        <line x1="67" y1="178" x2="133" y2="178" />
        <line x1="77" y1="155" x2="123" y2="201" />
        <line x1="123" y1="155" x2="77" y2="201" />
      </g>

      {/* Diamond frame */}
      <path d="M100,130 L148,178 L100,226 L52,178 Z"
            fill="none" stroke="#4c1d95" strokeWidth="0.9" opacity="0.5" />

      {/* Central orb */}
      <circle cx="100" cy="178" r="13" fill="#1a0533" stroke="#c084fc" strokeWidth="1.2" />
      <circle cx="100" cy="178" r="6" fill="#9333ea" opacity="0.85" filter="url(#tglow)" />
      <circle cx="100" cy="178" r="2.5" fill="#c084fc" />

      {/* Side crosses */}
      <g opacity="0.35" stroke="#9333ea" strokeWidth="0.8">
        <line x1="18" y1="178" x2="26" y2="178" />
        <line x1="22" y1="174" x2="22" y2="182" />
        <line x1="174" y1="178" x2="182" y2="178" />
        <line x1="178" y1="174" x2="178" y2="182" />
      </g>

      {/* ── Bottom ── */}
      {/* Bottom edge dots */}
      <circle cx="50" cy="293" r="1.5" fill="#7c3aed" opacity="0.7" />
      <circle cx="64" cy="293" r="1" fill="#6d28d9" opacity="0.5" />
      <circle cx="136" cy="293" r="1" fill="#6d28d9" opacity="0.5" />
      <circle cx="150" cy="293" r="1.5" fill="#7c3aed" opacity="0.7" />

      {/* Bottom label (inverted tarot style) */}
      <g transform="rotate(180, 100, 300)">
        <text x="100" y="296" textAnchor="middle" fontSize="8" fontFamily="Georgia, serif"
              fill="#c084fc" letterSpacing="4" opacity="0.9">· XXI ·</text>
      </g>
    </svg>
  );
}

/* ─── Dynamic font size based on word length ─────────────── */
function wordFontSize(word: string): string {
  const len = word.length;
  if (len <= 8)  return '30px';
  if (len <= 12) return '24px';
  if (len <= 17) return '19px';
  if (len <= 22) return '15px';
  return '12px';
}

/* ─── Crew role card face ─────────────────────────────────── */
function CrewFace({ word }: { word: string }) {
  return (
    <svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="cbg" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#0c2a3a" />
          <stop offset="100%" stopColor="#06101a" />
        </radialGradient>
        <filter id="cglow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <rect width="200" height="320" rx="10" fill="url(#cbg)" />
      <rect x="5" y="5" width="190" height="310" rx="8" fill="none" stroke="#0891b2" strokeWidth="1.5" />
      <rect x="14" y="14" width="172" height="292" rx="6" fill="none" stroke="#06b6d4" strokeWidth="0.6" opacity="0.5" />

      {/* Corners */}
      <path d="M14,38 L14,14 L38,14" fill="none" stroke="#22d3ee" strokeWidth="1.2" />
      <circle cx="14" cy="14" r="2.5" fill="#67e8f9" />
      <path d="M186,38 L186,14 L162,14" fill="none" stroke="#22d3ee" strokeWidth="1.2" />
      <circle cx="186" cy="14" r="2.5" fill="#67e8f9" />
      <path d="M14,282 L14,306 L38,306" fill="none" stroke="#22d3ee" strokeWidth="1.2" />
      <circle cx="14" cy="306" r="2.5" fill="#67e8f9" />
      <path d="M186,282 L186,306 L162,306" fill="none" stroke="#22d3ee" strokeWidth="1.2" />
      <circle cx="186" cy="306" r="2.5" fill="#67e8f9" />

      {/* Label */}
      <text x="100" y="34" textAnchor="middle" fontSize="7.5" fontFamily="Georgia, serif"
            fill="#67e8f9" letterSpacing="5" opacity="0.9">THE CREW</text>

      {/* Central star */}
      <circle cx="100" cy="120" r="30" fill="none" stroke="#0891b2" strokeWidth="0.8" opacity="0.5" />
      <g stroke="#22d3ee" strokeWidth="0.9" opacity="0.55" fill="none">
        <line x1="100" y1="94" x2="100" y2="146" />
        <line x1="74" y1="120" x2="126" y2="120" />
        <line x1="82" y1="102" x2="118" y2="138" />
        <line x1="118" y1="102" x2="82" y2="138" />
      </g>
      <circle cx="100" cy="120" r="8" fill="#0c2a3a" stroke="#22d3ee" strokeWidth="1" />
      <circle cx="100" cy="120" r="4" fill="#06b6d4" opacity="0.9" filter="url(#cglow)" />

      {/* Word */}
      <foreignObject x="20" y="155" width="160" height="100">
        <div xmlns="http://www.w3.org/1999/xhtml"
             style={{
               display: 'flex', alignItems: 'center', justifyContent: 'center',
               height: '100%', textAlign: 'center',
               fontFamily: 'Georgia, serif',
               fontSize: wordFontSize(word),
               fontWeight: '700',
               color: '#e0f7ff',
               lineHeight: '1.2',
               textShadow: '0 0 20px rgba(6,182,212,0.5)',
             }}>
          {word}
        </div>
      </foreignObject>

      <text x="100" y="280" textAnchor="middle" fontSize="7" fontFamily="Georgia, serif"
            fill="#06b6d4" letterSpacing="3" opacity="0.7">YOUR SECRET WORD</text>

      {/* Bottom label inverted */}
      <g transform="rotate(180, 100, 300)">
        <text x="100" y="296" textAnchor="middle" fontSize="7.5" fontFamily="Georgia, serif"
              fill="#67e8f9" letterSpacing="5" opacity="0.9">THE CREW</text>
      </g>
    </svg>
  );
}

/* ─── Imposter role card face ─────────────────────────────── */
function ImposterFace({ word, blind }: { word?: string; blind: boolean }) {
  return (
    <svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="ibg" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#3b0a0a" />
          <stop offset="100%" stopColor="#120306" />
        </radialGradient>
        <filter id="iglow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <rect width="200" height="320" rx="10" fill="url(#ibg)" />
      <rect x="5" y="5" width="190" height="310" rx="8" fill="none" stroke="#dc2626" strokeWidth="1.5" />
      <rect x="14" y="14" width="172" height="292" rx="6" fill="none" stroke="#ef4444" strokeWidth="0.6" opacity="0.5" />

      {/* Corners */}
      <path d="M14,38 L14,14 L38,14" fill="none" stroke="#f87171" strokeWidth="1.2" />
      <circle cx="14" cy="14" r="2.5" fill="#fca5a5" />
      <path d="M186,38 L186,14 L162,14" fill="none" stroke="#f87171" strokeWidth="1.2" />
      <circle cx="186" cy="14" r="2.5" fill="#fca5a5" />
      <path d="M14,282 L14,306 L38,306" fill="none" stroke="#f87171" strokeWidth="1.2" />
      <circle cx="14" cy="306" r="2.5" fill="#fca5a5" />
      <path d="M186,282 L186,306 L162,306" fill="none" stroke="#f87171" strokeWidth="1.2" />
      <circle cx="186" cy="306" r="2.5" fill="#fca5a5" />

      {/* Label */}
      <text x="100" y="34" textAnchor="middle" fontSize="7.5" fontFamily="Georgia, serif"
            fill="#fca5a5" letterSpacing="3" opacity="0.9">THE IMPOSTER</text>

      {/* Inverted star / chaos symbol */}
      <circle cx="100" cy="120" r="30" fill="none" stroke="#dc2626" strokeWidth="0.8" opacity="0.6" />
      <g stroke="#f87171" strokeWidth="1" opacity="0.6" fill="none">
        <line x1="100" y1="92" x2="100" y2="148" />
        <line x1="74" y1="120" x2="126" y2="120" />
        <line x1="80" y1="100" x2="120" y2="140" />
        <line x1="120" y1="100" x2="80" y2="140" />
      </g>
      <circle cx="100" cy="120" r="8" fill="#3b0a0a" stroke="#f87171" strokeWidth="1" />
      <circle cx="100" cy="120" r="4" fill="#ef4444" opacity="0.9" filter="url(#iglow)" />

      {/* Content */}
      {blind ? (
        <>
          <text x="100" y="190" textAnchor="middle" fontSize="15" fontFamily="Georgia, serif"
                fill="#f87171" letterSpacing="1" fontWeight="bold">BLUFF YOUR</text>
          <text x="100" y="215" textAnchor="middle" fontSize="15" fontFamily="Georgia, serif"
                fill="#f87171" letterSpacing="1" fontWeight="bold">WAY THROUGH</text>
          <text x="100" y="245" textAnchor="middle" fontSize="9" fontFamily="Georgia, serif"
                fill="#7f1d1d" letterSpacing="2" opacity="0.8">YOU HAVE NO WORD</text>
        </>
      ) : (
        <>
          <foreignObject x="20" y="155" width="160" height="100">
            <div xmlns="http://www.w3.org/1999/xhtml"
                 style={{
                   display: 'flex', alignItems: 'center', justifyContent: 'center',
                   height: '100%', textAlign: 'center',
                   fontFamily: 'Georgia, serif',
                   fontSize: word ? wordFontSize(word) : '30px',
                   fontWeight: '700',
                   color: '#fecaca',
                   lineHeight: '1.2',
                   textShadow: '0 0 20px rgba(220,38,38,0.5)',
                 }}>
              {word}
            </div>
          </foreignObject>
          <text x="100" y="278" textAnchor="middle" fontSize="7" fontFamily="Georgia, serif"
                fill="#dc2626" letterSpacing="2" opacity="0.8">DIFFERENT FROM CREW</text>
        </>
      )}

      {/* Bottom label inverted */}
      <g transform="rotate(180, 100, 300)">
        <text x="100" y="296" textAnchor="middle" fontSize="7.5" fontFamily="Georgia, serif"
              fill="#fca5a5" letterSpacing="3" opacity="0.9">THE IMPOSTER</text>
      </g>
    </svg>
  );
}

/* ─── Main Reveal page ────────────────────────────────────── */
export default function Reveal() {
  const navigate = useNavigate();
  const { session, advanceReveal } = useGameStore();
  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);
  const vibrate = useVibrate();

  const [phase, setPhase] = useState<Phase>('waiting');
  const [showRole, setShowRole] = useState(false);
  const [scaleX, setScaleX] = useState(1);

  useWakeLock(true);

  useEffect(() => {
    setPhase('waiting');
    setShowRole(false);
    setScaleX(1);
  }, [session?.currentRevealIndex]);

  useEffect(() => {
    if (!session) navigate('/');
  }, [session, navigate]);

  if (!session) return null;

  const { reveals, currentRevealIndex } = session;
  const current = reveals[currentRevealIndex];
  const isImposter = current.role === 'imposter';
  const isLastPlayer = currentRevealIndex === reveals.length - 1;

  /* ── Flip animation ── */
  const handleReveal = () => {
    if (phase !== 'waiting') return;
    vibrate(80);

    if (!animationsEnabled) {
      setShowRole(true);
      setPhase('revealed');
      return;
    }

    setPhase('revealing');
    setScaleX(0);
    setTimeout(() => {
      setShowRole(true);
      setScaleX(1);
      setTimeout(() => setPhase('revealed'), 250);
    }, 250);
  };

  const handleContinue = () => {
    if (phase === 'passing') return;
    setPhase('passing');
    if (isLastPlayer) {
      navigate('/end-reveal');
    } else {
      setTimeout(() => advanceReveal(), 300);
    }
  };

  /* ── Glow color based on role + phase ── */
  // In similar mode the imposter's card looks like a crew card (no red reveal)
  const isSimilarImposter = isImposter && session.mode === 'similar';
  const glowClass = showRole
    ? (isImposter && !isSimilarImposter) ? 'glow-red' : 'glow-cyan'
    : 'glow-purple';

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-5 py-10 relative overflow-hidden"
         style={{ background: '#07030e' }}>

      {/* ── Ambient radial glow ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            background: showRole
              ? (isImposter && !isSimilarImposter)
                ? 'radial-gradient(ellipse at 50% 60%, rgba(185,28,28,0.12) 0%, transparent 65%)'
                : 'radial-gradient(ellipse at 50% 60%, rgba(8,145,178,0.12) 0%, transparent 65%)'
              : 'radial-gradient(ellipse at 50% 60%, rgba(109,40,217,0.12) 0%, transparent 65%)',
          }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        />
      </div>

      {/* ── Player header ── */}
      <motion.div
        key={currentRevealIndex}
        initial={animationsEnabled ? { opacity: 0, y: -14 } : undefined}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="text-center z-10 w-full"
      >
        <p className="text-xs font-medium tracking-widest uppercase" style={{ color: '#8b7cb3' }}>
          Player {currentRevealIndex + 1} of {reveals.length}
        </p>
        <h2 className="font-cinzel text-3xl font-bold mt-1 tracking-wide" style={{ color: '#e0ccaa' }}>
          {current.player.name}
        </h2>

        {/* Progress dots */}
        <div className="flex gap-2 justify-center mt-4">
          {reveals.map((_, i) => (
            <motion.div
              key={i}
              animate={{ width: i === currentRevealIndex ? 28 : 14 }}
              transition={{ duration: 0.25 }}
              className="h-1 rounded-full"
              style={{
                background: i < currentRevealIndex
                  ? '#7c3aed'
                  : i === currentRevealIndex
                  ? '#c9973a'
                  : 'rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* ── Tarot Card ── */}
      <div className="z-10 w-full flex flex-col items-center gap-4">
        {/* Card glow pedestal — the Pinterest "light under card" effect */}
        <div className="relative w-full max-w-[220px]">
          {/* Ground glow */}
          <motion.div
            animate={{
              opacity: showRole ? 0.9 : 0.5,
              scaleX: showRole ? 1.1 : 1,
            }}
            transition={{ duration: 0.6 }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4/5 h-6 rounded-full blur-xl pointer-events-none"
            style={{
              background: showRole
                ? (isImposter && !isSimilarImposter)
                  ? 'rgba(220,38,38,0.6)'
                  : 'rgba(6,182,212,0.6)'
                : 'rgba(139,92,246,0.6)',
            }}
          />

          {/* The card itself */}
          <div
            onClick={phase === 'waiting' ? handleReveal : undefined}
            style={{ cursor: phase === 'waiting' ? 'pointer' : 'default' }}
          >
            <motion.div
              animate={{ scaleX }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.6, 1] }}
              className={`w-full rounded-xl overflow-hidden transition-all duration-500 ${glowClass}`}
              style={{ aspectRatio: '200/320' }}
            >
              {showRole ? (
                // In similar mode the imposter sees a normal crew card (their similar word, no red reveal)
                (isImposter && !isSimilarImposter)
                  ? <ImposterFace word={current.word} blind={session.mode === 'blind'} />
                  : <CrewFace word={current.word || ''} />
              ) : (
                <TarotCardBack />
              )}
            </motion.div>
          </div>
        </div>

        {/* Tap hint when waiting */}
        <AnimatePresence>
          {phase === 'waiting' && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4 }}
              className="font-cinzel text-xs tracking-widest text-center select-none"
              style={{ color: '#6d5a9c' }}
            >
              Tap card to draw your fate
            </motion.p>
          )}
        </AnimatePresence>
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
                <Sparkles size={17} className="mr-2 inline-block align-middle" />
                Reveal
              </Button>
            </motion.div>
          )}

          {phase === 'revealing' && (
            <motion.div key="revealing" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Button size="lg" fullWidth disabled>
                Drawing your card…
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
                  'All Cards Drawn'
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

        <AnimatePresence>
          {phase === 'revealed' && !isLastPlayer && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-cinzel text-center text-xs tracking-widest"
              style={{ color: '#5b4d7a' }}
            >
              Next: <span style={{ color: '#9d86c7' }}>{reveals[currentRevealIndex + 1]?.player.name}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
