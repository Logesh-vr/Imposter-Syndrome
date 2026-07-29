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
      const session = buildGameSession(mode, cats, players, imposterCount);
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
      className={[
        'w-full text-left p-5 rounded-3xl border-2 transition-all duration-200 focus:outline-none',
        mode === value
          ? 'border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/15'
          : 'border-white/8 bg-white/3 hover:border-white/15',
      ].join(' ')}
    >
      <div className="flex items-start gap-4">
        <div className={`p-2.5 rounded-2xl ${mode === value ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-gray-500'}`}>
          {icon}
        </div>
        <div>
          <p className={`font-bold text-base ${mode === value ? 'text-white' : 'text-gray-300'}`}>{title}</p>
          <p className="text-sm text-gray-500 mt-1 leading-snug">{desc}</p>
        </div>
        {mode === value && (
          <div className="ml-auto">
            <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
              <Check size={11} strokeWidth={3} className="text-white" />
            </div>
          </div>
        )}
      </div>
    </motion.button>
  );

  return (
    <div className="min-h-screen bg-[#111111] flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#111111]/90 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3 px-4 py-4 max-w-lg mx-auto">
          <button
            onClick={goBack}
            className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ChevronLeft size={22} />
          </button>
          <div className="flex-1">
            <h2 className="text-white font-bold text-lg leading-none">New Game</h2>
            <p className="text-gray-600 text-xs mt-0.5 capitalize">{step} setup</p>
          </div>
          {/* Progress dots */}
          <div className="flex gap-1.5">
            {steps.map((s, i) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i <= stepIndex ? 'bg-purple-500 w-5' : 'bg-white/10 w-1.5'
                }`}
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
                  <h3 className="text-2xl font-bold text-white">Game Mode</h3>
                  <p className="text-gray-500 text-sm mt-1">Choose how the imposter plays</p>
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
                  <h3 className="text-2xl font-bold text-white">Categories</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Select one or more — we'll pick one randomly each game
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {CATEGORY_REGISTRY.map((cat) => (
                    <Chip
                      key={cat.id}
                      label={cat.label}
                      emoji={cat.emoji}
                      selected={selectedCategories.includes(cat.id)}
                      onToggle={() => toggleCategory(cat.id)}
                    />
                  ))}
                </div>
                {selectedCategories.length === 0 && (
                  <p className="text-xs text-amber-500/80 bg-amber-500/10 rounded-xl px-3 py-2">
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
                  <h3 className="text-2xl font-bold text-white">Players</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Add 3–20 players
                  </p>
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
                    className="shrink-0 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl px-4 flex items-center justify-center transition-colors"
                  >
                    <Plus size={22} />
                  </motion.button>
                </div>

                {/* Player list */}
                <div className="flex flex-col gap-2">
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
                          <span className="text-gray-600 text-sm font-mono w-5 shrink-0 text-center">
                            {index + 1}
                          </span>
                          {editingId === player.id ? (
                            <input
                              autoFocus
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && commitEdit()}
                              className="flex-1 bg-transparent text-white text-base focus:outline-none border-b border-purple-500 pb-0.5"
                              maxLength={24}
                            />
                          ) : (
                            <span className="flex-1 text-white text-base font-medium">{player.name}</span>
                          )}
                          {editingId === player.id ? (
                            <div className="flex gap-1">
                              <button onClick={commitEdit} className="p-1.5 text-cyan-400 hover:text-cyan-300">
                                <Check size={16} />
                              </button>
                              <button onClick={() => setEditingId(null)} className="p-1.5 text-gray-500 hover:text-gray-400">
                                <X size={16} />
                              </button>
                            </div>
                          ) : (
                            <div className="flex gap-1">
                              <button
                                onClick={() => startEditing(player.id, player.name)}
                                className="p-1.5 text-gray-600 hover:text-gray-300 transition-colors"
                              >
                                <Pencil size={15} />
                              </button>
                              <button
                                onClick={() => removePlayer(player.id)}
                                className="p-1.5 text-gray-600 hover:text-red-400 transition-colors"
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
                    <div className="text-center py-10 text-gray-600">
                      <Users size={40} className="mx-auto mb-3 opacity-30" />
                      <p className="text-sm">Add at least 3 players</p>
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
                  <h3 className="text-2xl font-bold text-white">Ready to Play</h3>
                  <p className="text-gray-500 text-sm mt-1">Review and start</p>
                </div>

                {/* Summary cards */}
                <Card glow="purple">
                  <div className="flex flex-col gap-4">
                    <SummaryRow label="Mode" value={mode === 'blind' ? '⚡ Blind Imposter' : '🔀 Similar Words'} />
                    <SummaryRow
                      label="Categories"
                      value={
                        CATEGORY_REGISTRY.filter((c) => selectedCategories.includes(c.id))
                          .map((c) => `${c.emoji} ${c.label}`)
                          .join(', ')
                      }
                    />
                    <SummaryRow label="Players" value={`${players.length} players`} />
                  </div>
                </Card>

                {/* Imposter count */}
                <div>
                  <label className="text-sm font-medium text-gray-400 block mb-2">
                    Number of Imposters
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => setImposterOpen(!imposterOpen)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 text-white text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <span className="font-semibold">{imposterCount} Imposter{imposterCount > 1 ? 's' : ''}</span>
                      <ChevronDown size={18} className={`text-gray-500 transition-transform ${imposterOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {imposterOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="absolute top-full mt-2 left-0 right-0 bg-[#242424] border border-white/10 rounded-2xl overflow-hidden z-10 shadow-xl"
                        >
                          {[1, 2, 3].map((n) => {
                            const disabled = n > maxImposters;
                            return (
                              <button
                                key={n}
                                onClick={() => { if (!disabled) { setImposterCount(n); setImposterOpen(false); } }}
                                disabled={disabled}
                                className={[
                                  'w-full px-4 py-3 text-left flex items-center justify-between transition-colors',
                                  n === imposterCount ? 'bg-purple-600/20 text-white' : 'text-gray-300 hover:bg-white/5',
                                  disabled ? 'opacity-30 cursor-not-allowed' : '',
                                ].join(' ')}
                              >
                                <span>{n} Imposter{n > 1 ? 's' : ''}</span>
                                {disabled && <span className="text-xs text-gray-600">Needs {n * 2 + 1}+ players</span>}
                                {n === imposterCount && !disabled && <Check size={15} className="text-purple-400" />}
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
      <div className="fixed bottom-0 left-0 right-0 bg-[#111111]/95 backdrop-blur-md border-t border-white/5 px-4 py-4 z-20">
        <div className="max-w-lg mx-auto">
          {step === 'review' ? (
            <Button
              size="lg"
              fullWidth
              onClick={startGame}
              disabled={!canStart}
            >
              Start Game 🎮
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
      <span className="text-xs text-gray-600 uppercase tracking-wider font-semibold">{label}</span>
      <span className="text-sm text-gray-300 font-medium leading-snug">{value}</span>
    </div>
  );
}
