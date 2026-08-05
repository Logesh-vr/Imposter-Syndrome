import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  ChevronLeft,
  Plus,
  Trash2,
  Pencil,
  Check,
  X,
  Users,
  Zap,
  Shuffle,
  ChevronDown,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { Input } from '../components/ui/Input';
import { Toggle } from '../components/ui/Toggle';
import { useGameStore } from '../store/gameStore';
import { CATEGORY_REGISTRY, getCategoriesById } from '../data';
import { buildGameSession } from '../utils/gameLogic';
import type { GameMode } from '../types';

type SetupStep = 'mode' | 'categories' | 'players' | 'review';

export default function Setup() {
  const navigate = useNavigate();
  const {
    mode, setMode,
    selectedCategories, toggleCategory,
    players, addPlayer, removePlayer, updatePlayer,
    imposterCount, setImposterCount,
    randomizePlayerOrder, setRandomizePlayerOrder,
    setSession,
  } = useGameStore();

  const animationsEnabled = useGameStore((s) => s.settings.animationsEnabled);

  const [step, setStep] = useState<SetupStep>('mode');
  const [newPlayerName, setNewPlayerName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [error, setError] = useState('');
  const [imposterOpen, setImposterOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // ── Helpers ──────────────────────────────────────────────

  const maxImposters = Math.floor((players.length - 1) / 2);

  const addPlayerHandler = () => {
    const name = newPlayerName.trim();
    if (!name) return;
    if (players.some((p) => p.name.toLowerCase() === name.toLowerCase())) {
      setError('Name already exists');
      return;
    }
    if (players.length >= 20) {
      setError('Maximum 20 players');
      return;
    }
    addPlayer(name);
    setNewPlayerName('');
    setError('');
    inputRef.current?.focus();
  };

  const startEditing = (id: string, name: string) => {
    setEditingId(id);
    setEditValue(name);
  };

  const commitEdit = () => {
    if (!editValue.trim()) return;
    updatePlayer(editingId!, editValue);
    setEditingId(null);
  };

  const startGame = () => {
    try {
      const cats = getCategoriesById(selectedCategories);
      const session = buildGameSession(mode, cats, players, imposterCount, randomizePlayerOrder);
      setSession(session);
      navigate('/reveal');
    } catch (e) {
      setError((e as Error).message);
    }
  };

  // ── Validation per step ───────────────────────────────────

  const canAdvanceCats = selectedCategories.length > 0;
  const canAdvancePlayers = players.length >= 3;
  const canStart = canAdvancePlayers && imposterCount <= maxImposters && imposterCount >= 1;

  // ── Step renderer ─────────────────────────────────────────

  const steps: SetupStep[] = ['mode', 'categories', 'players', 'review'];
  const stepIndex = steps.indexOf(step);

  const goNext = () => {
    if (step === 'mode') setStep('categories');
    else if (step === 'categories') setStep('players');
    else if (step === 'players') setStep('review');
  };

  const goBack = () => {
    if (step === 'mode') navigate('/');
    else if (step === 'categories') setStep('mode');
    else if (step === 'players') setStep('categories');
    else if (step === 'review') setStep('players');
  };

  // ── Slide animation ───────────────────────────────────────

  const slideVariants: Variants = {
    enter: { x: 60, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -60, opacity: 0 },
  };

  const ModeCard = ({ value, title, desc, icon }: { value: GameMode; title: string; desc: string; icon: React.ReactNode }) => (
    <motion.button
      whileTap={animationsEnabled ? { scale: 0.97 } : undefined}
      onClick={() => setMode(value)}
      className="w-full text-left p-5 rounded-3xl transition-all duration-200 focus:outline-none"
      style={{
        background: mode === value
          ? 'linear-gradient(135deg, #2d1060 0%, #180835 100%)'
          : 'rgba(124,58,237,0.06)',
        border: mode === value
          ? '1px solid rgba(201,151,58,0.5)'
          : '1px solid rgba(124,58,237,0.2)',
        boxShadow: mode === value
          ? '0 0 20px rgba(124,58,237,0.2), inset 0 1px 0 rgba(201,151,58,0.1)'
          : 'none',
      }}
    >
      <div className="flex items-start gap-4">
        <div
          className="p-2.5 rounded-2xl"
          style={{
            background: mode === value ? 'rgba(201,151,58,0.12)' : 'rgba(124,58,237,0.1)',
            color: mode === value ? '#c9973a' : '#6d5a9c',
          }}
        >
          {icon}
        </div>
        <div>
          <p className="font-cinzel font-bold text-sm tracking-wide" style={{ color: mode === value ? '#e0ccaa' : '#9d86c7' }}>{title}</p>
          <p className="text-xs mt-1 leading-snug" style={{ color: '#5b4d7a' }}>{desc}</p>
        </div>
        {mode === value && (
          <div className="ml-auto shrink-0">
            <div className="w-5 h-5 rounded-full flex items-center justify-center"
                 style={{ background: '#c9973a' }}>
              <Check size={11} strokeWidth={3} className="text-black" />
            </div>
          </div>
        )}
      </div>
    </motion.button>
  );

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#07030e' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-20 backdrop-blur-md"
        style={{ background: 'rgba(7,3,14,0.90)', borderBottom: '1px solid rgba(124,58,237,0.18)' }}
      >
        <div className="flex items-center gap-3 px-4 py-4 max-w-lg mx-auto">
          <button
            onClick={goBack}
            className="p-2 rounded-xl transition-colors"
            style={{ color: '#6d5a9c' }}
          >
            <ChevronLeft size={22} />
          </button>
          <div className="flex-1">
            <h2 className="font-cinzel text-sm font-bold tracking-widest" style={{ color: '#c9973a' }}>New Game</h2>
            <p className="font-cinzel text-xs mt-0.5 tracking-widest capitalize" style={{ color: '#4a3a6a' }}>{step}</p>
          </div>
          {/* Progress dots */}
          <div className="flex gap-1.5">
            {steps.map((s, i) => (
              <div
                key={s}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i <= stepIndex ? '1.25rem' : '0.375rem',
                  background: i <= stepIndex ? '#c9973a' : 'rgba(124,58,237,0.2)',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-lg mx-auto px-4 pb-32 pt-6">
          <AnimatePresence mode="wait">
            {/* ── STEP: MODE ── */}
            {step === 'mode' && (
              <motion.div
                key="mode"
                variants={animationsEnabled ? slideVariants : undefined}
                initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-5"
              >
                <div>
                  <h3 className="font-cinzel text-2xl font-bold tracking-wide" style={{ color: '#e0ccaa' }}>Game Mode</h3>
                  <p className="text-sm mt-1" style={{ color: '#5b4d7a' }}>Choose how the imposter plays</p>
                </div>
                <div className="flex flex-col gap-3">
                  <ModeCard
                    value="blind"
                    title="Blind Imposter"
                    desc="The imposter gets no word — they must bluff from scratch."
                    icon={<Zap size={20} />}
                  />
                  <ModeCard
                    value="similar"
                    title="Similar Words"
                    desc="Crew gets one word; the imposter gets a similar but different word."
                    icon={<Shuffle size={20} />}
                  />
                </div>
              </motion.div>
            )}

            {/* ── STEP: CATEGORIES ── */}
            {step === 'categories' && (
              <motion.div
                key="categories"
                variants={animationsEnabled ? slideVariants : undefined}
                initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-5"
              >
                <div>
                  <h3 className="font-cinzel text-2xl font-bold tracking-wide" style={{ color: '#e0ccaa' }}>Categories</h3>
                  <p className="text-sm mt-1" style={{ color: '#5b4d7a' }}>Select one or more — a random one is chosen each game</p>
                </div>

                {/* 2-column square card grid */}
                <div className="grid grid-cols-3 gap-2.5">
                  {CATEGORY_REGISTRY.map((cat) => {
                    const isSelected = selectedCategories.includes(cat.id);
                    return (
                      <motion.button
                        key={cat.id}
                        whileTap={animationsEnabled ? { scale: 0.95 } : undefined}
                        onClick={() => toggleCategory(cat.id)}
                        className="relative w-full focus:outline-none rounded-2xl"
                        style={{
                          aspectRatio: '1 / 1',
                          background: isSelected
                            ? 'linear-gradient(135deg, #2d1060 0%, #180835 100%)'
                            : 'rgba(124,58,237,0.06)',
                          border: isSelected
                            ? '1.5px solid rgba(201,151,58,0.55)'
                            : '1.5px solid rgba(124,58,237,0.22)',
                          boxShadow: isSelected
                            ? '0 0 18px rgba(124,58,237,0.25), inset 0 1px 0 rgba(201,151,58,0.1)'
                            : 'none',
                        }}
                      >
                        {/* Selected checkmark badge */}
                        {isSelected && (
                          <div
                            className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ background: '#c9973a' }}
                          >
                            <Check size={10} strokeWidth={3} className="text-black" />
                          </div>
                        )}

                        {/* Card content — vertically centred */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3">
                          <span style={{ fontSize: '2rem', lineHeight: 1 }}>{cat.emoji}</span>
                          <span
                            className="font-cinzel text-xs font-semibold text-center leading-tight"
                            style={{ color: isSelected ? '#e0ccaa' : '#7a6a9c' }}
                          >
                            {cat.label}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {selectedCategories.length === 0 && (
                  <p className="text-xs text-amber-500/80 bg-amber-500/10 rounded-xl px-3 py-2 text-center">
                    Select at least one category to continue
                  </p>
                )}
              </motion.div>
            )}

            {/* ── STEP: PLAYERS ── */}
            {step === 'players' && (
              <motion.div
                key="players"
                variants={animationsEnabled ? slideVariants : undefined}
                initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-5"
              >
                <div>
                  <h3 className="font-cinzel text-2xl font-bold tracking-wide" style={{ color: '#e0ccaa' }}>Players</h3>
                  <p className="text-sm mt-1" style={{ color: '#5b4d7a' }}>Add 3–20 players</p>
                </div>

                {/* Add player input */}
                <div className="flex gap-2">
                  <Input
                    ref={inputRef}
                    placeholder="Player name…"
                    value={newPlayerName}
                    onChange={(e) => { setNewPlayerName(e.target.value); setError(''); }}
                    onKeyDown={(e) => e.key === 'Enter' && addPlayerHandler()}
                    maxLength={24}
                    className="flex-1"
                    error={error}
                  />
                  <motion.button
                    whileTap={animationsEnabled ? { scale: 0.92 } : undefined}
                    onClick={addPlayerHandler}
                    className="shrink-0 rounded-2xl px-4 flex items-center justify-center transition-all duration-200"
                    style={{
                      background: 'linear-gradient(135deg, #3b1a6e 0%, #1e0a3c 100%)',
                      border: '1px solid rgba(201,151,58,0.45)',
                      color: '#c9973a',
                      boxShadow: '0 0 12px rgba(124,58,237,0.25)',
                    }}
                  >
                    <Plus size={22} />
                  </motion.button>
                </div>

                {/* Player list */}
                <div className="flex flex-col gap-2">
                  <div className="mb-2 mt-1">
                    <Toggle
                      checked={randomizePlayerOrder}
                      onChange={setRandomizePlayerOrder}
                      label="Randomize reveal order"
                      description="If disabled, cards are revealed in the exact order inputted above."
                    />
                  </div>
                  <AnimatePresence>
                    {players.map((player, index) => (
                      <motion.div
                        key={player.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Card className="flex items-center gap-3 py-3 px-4">
                          <span className="font-cinzel text-xs font-semibold w-5 shrink-0 text-center" style={{ color: '#4a3a6a' }}>
                            {index + 1}
                          </span>
                          {editingId === player.id ? (
                            <input
                              autoFocus
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && commitEdit()}
                              className="flex-1 bg-transparent text-base focus:outline-none pb-0.5"
                              style={{ color: '#e0ccaa', borderBottom: '1px solid #c9973a' }}
                              maxLength={24}
                            />
                          ) : (
                            <span className="flex-1 text-sm font-medium" style={{ color: '#e0ccaa' }}>{player.name}</span>
                          )}
                          {editingId === player.id ? (
                            <div className="flex gap-1">
                              <button onClick={commitEdit} className="p-1.5 transition-colors" style={{ color: '#c9973a' }}>
                                <Check size={16} />
                              </button>
                              <button onClick={() => setEditingId(null)} className="p-1.5 transition-colors" style={{ color: '#4a3a6a' }}>
                                <X size={16} />
                              </button>
                            </div>
                          ) : (
                            <div className="flex gap-1">
                              <button
                                onClick={() => startEditing(player.id, player.name)}
                                className="p-1.5 transition-colors"
                                style={{ color: '#4a3a6a' }}
                              >
                                <Pencil size={15} />
                              </button>
                              <button
                                onClick={() => removePlayer(player.id)}
                                className="p-1.5 transition-colors"
                                style={{ color: '#4a3a6a' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#f87171')}
                                onMouseLeave={e => (e.currentTarget.style.color = '#4a3a6a')}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          )}
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {players.length === 0 && (
                    <div className="text-center py-10">
                      <Users size={36} className="mx-auto mb-3" style={{ color: '#2d1a4a', opacity: 0.5 }} />
                      <p className="font-cinzel text-xs tracking-widest" style={{ color: '#3d2d5a' }}>Add at least 3 players</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ── STEP: REVIEW ── */}
            {step === 'review' && (
              <motion.div
                key="review"
                variants={animationsEnabled ? slideVariants : undefined}
                initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-5"
              >
                <div>
                  <h3 className="font-cinzel text-2xl font-bold tracking-wide" style={{ color: '#e0ccaa' }}>Ready to Play</h3>
                  <p className="text-sm mt-1" style={{ color: '#5b4d7a' }}>Review and begin the ritual</p>
                </div>

                {/* Summary cards */}
                <Card glow="purple">
                  <div className="flex flex-col gap-4">
                    <SummaryRow label="Mode" value={mode === 'blind' ? 'Blind Imposter' : 'Similar Words'} />
                    <SummaryRow
                      label="Categories"
                      value={
                        CATEGORY_REGISTRY.filter((c) => selectedCategories.includes(c.id))
                          .map((c) => c.label)
                          .join(', ')
                      }
                    />
                    <SummaryRow label="Players" value={`${players.length} players`} />
                  </div>
                </Card>

                {/* Imposter count */}
                <div>
                  <label className="font-cinzel text-xs tracking-widest uppercase block mb-2" style={{ color: '#4a3a6a' }}>
                    Number of Imposters
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => setImposterOpen(!imposterOpen)}
                      className="w-full rounded-2xl px-4 py-3.5 text-left flex items-center justify-between focus:outline-none transition-all duration-200"
                      style={{
                        background: 'rgba(124,58,237,0.08)',
                        border: '1px solid rgba(124,58,237,0.25)',
                      }}
                    >
                      <span className="font-cinzel text-sm font-semibold tracking-wide" style={{ color: '#e0ccaa' }}>{imposterCount} Imposter{imposterCount > 1 ? 's' : ''}</span>
                      <ChevronDown size={18} style={{ color: '#6d5a9c' }} className={`transition-transform ${imposterOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {imposterOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="absolute top-full mt-2 left-0 right-0 rounded-2xl overflow-hidden z-10"
                          style={{
                            background: '#100619',
                            border: '1px solid rgba(124,58,237,0.3)',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
                          }}
                        >
                          {[1, 2, 3].map((n) => {
                            const disabled = n > maxImposters;
                            return (
                              <button
                                key={n}
                                onClick={() => { if (!disabled) { setImposterCount(n); setImposterOpen(false); } }}
                                disabled={disabled}
                                className="w-full px-4 py-3 text-left flex items-center justify-between transition-all duration-150"
                                style={{
                                  background: n === imposterCount ? 'rgba(124,58,237,0.18)' : 'transparent',
                                  color: disabled ? '#3d2d5a' : n === imposterCount ? '#e0ccaa' : '#9d86c7',
                                  opacity: disabled ? 0.4 : 1,
                                  cursor: disabled ? 'not-allowed' : 'pointer',
                                }}
                              >
                                <span className="font-cinzel text-xs tracking-wide">{n} Imposter{n > 1 ? 's' : ''}</span>
                                {disabled && <span className="text-xs" style={{ color: '#3d2d5a' }}>Needs {n * 2 + 1}+ players</span>}
                                {n === imposterCount && !disabled && <Check size={15} style={{ color: '#c9973a' }} />}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  {imposterCount > maxImposters && (
                    <p className="text-xs text-red-400 mt-2">
                      Too many imposters for {players.length} players
                    </p>
                  )}
                </div>

                {error && (
                  <p className="text-sm text-red-400 bg-red-500/10 rounded-xl px-3 py-2">{error}</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Fixed bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 backdrop-blur-md px-4 py-4 z-20"
           style={{ background: 'rgba(7,3,14,0.95)', borderTop: '1px solid rgba(124,58,237,0.18)' }}>
        <div className="max-w-lg mx-auto">
          {step === 'review' ? (
            <Button
              size="lg"
              fullWidth
              onClick={startGame}
              disabled={!canStart}
            >
              Begin the Ritual
            </Button>
          ) : (
            <Button
              size="lg"
              fullWidth
              onClick={goNext}
              disabled={
                (step === 'categories' && !canAdvanceCats) ||
                (step === 'players' && !canAdvancePlayers)
              }
            >
              Continue
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-cinzel text-xs tracking-widest uppercase" style={{ color: '#4a3a6a' }}>{label}</span>
      <span className="font-cinzel text-xs font-semibold leading-snug" style={{ color: '#c9973a' }}>{value}</span>
    </div>
  );
}
