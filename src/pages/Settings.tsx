import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ChevronLeft, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Toggle } from '../components/ui/Toggle';
import { useGameStore } from '../store/gameStore';

export default function Settings() {
  const navigate = useNavigate();
  const { settings, updateSettings, resetSettings } = useGameStore();
  const animationsEnabled = settings.animationsEnabled;

  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 280, damping: 22 } },
  };

  const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <p className="font-cinzel text-xs tracking-widest uppercase mb-3 px-1" style={{ color: '#4a3a6a' }}>
      {children}
    </p>
  );

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#07030e' }}>

      {/* Sticky header */}
      <div
        className="sticky top-0 z-10 backdrop-blur-md"
        style={{
          background: 'rgba(7,3,14,0.88)',
          borderBottom: '1px solid rgba(124,58,237,0.18)',
        }}
      >
        <div className="flex items-center gap-3 px-4 py-4 max-w-lg mx-auto">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-xl transition-colors"
            style={{ color: '#6d5a9c' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#e0ccaa')}
            onMouseLeave={e => (e.currentTarget.style.color = '#6d5a9c')}
          >
            <ChevronLeft size={22} />
          </button>
          <h2 className="font-cinzel text-base font-bold tracking-widest" style={{ color: '#c9973a' }}>
            Settings
          </h2>
        </div>
      </div>

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl"
             style={{ background: 'rgba(88,28,135,0.1)' }} />
      </div>

      <div className="flex-1 overflow-y-auto relative z-10">
        <div className="max-w-lg mx-auto px-4 pt-6 pb-24">
          <motion.div
            variants={animationsEnabled ? container : undefined}
            initial={animationsEnabled ? 'hidden' : undefined}
            animate={animationsEnabled ? 'show' : undefined}
            className="flex flex-col gap-6"
          >
            {/* Experience */}
            <motion.div variants={animationsEnabled ? item : undefined}>
              <SectionLabel>Experience</SectionLabel>
              <Card glow="purple">
                <div className="flex flex-col gap-5">
                  <Toggle
                    label="Animations"
                    description="Card flips, transitions and micro-animations"
                    checked={settings.animationsEnabled}
                    onChange={(v) => updateSettings({ animationsEnabled: v })}
                  />
                  <div style={{ borderTop: '1px solid rgba(124,58,237,0.15)' }} />
                  <Toggle
                    label="Vibration"
                    description="Brief haptic pulse when drawing a card"
                    checked={settings.vibrationEnabled}
                    onChange={(v) => updateSettings({ vibrationEnabled: v })}
                  />
                </div>
              </Card>
            </motion.div>

            {/* About */}
            <motion.div variants={animationsEnabled ? item : undefined}>
              <SectionLabel>About</SectionLabel>
              <Card>
                <div className="flex flex-col gap-3.5">
                  {[
                    { label: 'App', value: 'Imposter Syndrome', highlight: false },
                    { label: 'Version', value: '1.0.0', highlight: false },
                    { label: 'Internet Required', value: 'Never', highlight: true },
                    { label: 'Data Stored', value: 'Locally only', highlight: false },
                  ].map(({ label, value, highlight }) => (
                    <div key={label} className="flex justify-between items-center">
                      <span className="text-sm" style={{ color: '#5b4d7a' }}>{label}</span>
                      <span
                        className="font-cinzel text-xs font-semibold tracking-wide"
                        style={{ color: highlight ? '#c9973a' : '#9d86c7' }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Reset */}
            <motion.div variants={animationsEnabled ? item : undefined}>
              <SectionLabel>Reset</SectionLabel>
              <Button
                variant="ghost"
                fullWidth
                size="md"
                onClick={() => {
                  if (confirm('Reset all settings to defaults?')) resetSettings();
                }}
                className="flex items-center justify-center gap-2"
              >
                <RotateCcw size={15} />
                Reset All Settings
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
