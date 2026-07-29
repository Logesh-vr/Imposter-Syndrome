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

  return (
    <div className="min-h-screen bg-[#111111] flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#111111]/90 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3 px-4 py-4 max-w-lg mx-auto">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ChevronLeft size={22} />
          </button>
          <h2 className="text-white font-bold text-lg">Settings</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-lg mx-auto px-4 pt-6 pb-20">
          <motion.div
            variants={animationsEnabled ? container : undefined}
            initial={animationsEnabled ? 'hidden' : undefined}
            animate={animationsEnabled ? 'show' : undefined}
            className="flex flex-col gap-6"
          >
            {/* Experience */}
            <motion.div variants={animationsEnabled ? item : undefined}>
              <p className="text-xs text-gray-600 uppercase tracking-widest font-bold mb-3 px-1">
                Experience
              </p>
              <Card>
                <div className="flex flex-col gap-5">
                  <Toggle
                    label="Animations"
                    description="Card flips, transitions and micro-animations"
                    checked={settings.animationsEnabled}
                    onChange={(v) => updateSettings({ animationsEnabled: v })}
                  />
                  <div className="border-t border-white/5" />
                  <Toggle
                    label="Vibration"
                    description="Brief haptic pulse when revealing a role"
                    checked={settings.vibrationEnabled}
                    onChange={(v) => updateSettings({ vibrationEnabled: v })}
                  />
                </div>
              </Card>
            </motion.div>

            {/* About */}
            <motion.div variants={animationsEnabled ? item : undefined}>
              <p className="text-xs text-gray-600 uppercase tracking-widest font-bold mb-3 px-1">
                About
              </p>
              <Card>
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">App</span>
                    <span className="text-gray-300 text-sm font-medium">Imposter Syndrome</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Version</span>
                    <span className="text-gray-300 text-sm font-medium">1.0.0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Internet Required</span>
                    <span className="text-cyan-400 text-sm font-medium">Never</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Data Stored</span>
                    <span className="text-gray-300 text-sm font-medium">Locally only</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Reset */}
            <motion.div variants={animationsEnabled ? item : undefined}>
              <p className="text-xs text-gray-600 uppercase tracking-widest font-bold mb-3 px-1">
                Reset
              </p>
              <Button
                variant="ghost"
                fullWidth
                size="md"
                onClick={() => {
                  if (confirm('Reset all settings to defaults?')) resetSettings();
                }}
                className="flex items-center justify-center gap-2"
              >
                <RotateCcw size={16} />
                Reset All Settings
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
