import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Player,
  GameMode,
  GameSession,
  AppSettings,
} from '../types';

// ============================================================
// Setup state (persisted between setup steps)
// ============================================================

interface SetupState {
  mode: GameMode;
  selectedCategories: string[];
  players: Player[];
  imposterCount: number;
  randomizePlayerOrder: boolean;

  setMode: (mode: GameMode) => void;
  toggleCategory: (category: string) => void;
  setSelectedCategories: (cats: string[]) => void;
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  updatePlayer: (id: string, name: string) => void;
  setImposterCount: (count: number) => void;
  setRandomizePlayerOrder: (val: boolean) => void;
  resetSetup: () => void;
}

// ============================================================
// Active game session
// ============================================================

interface SessionState {
  session: GameSession | null;
  setSession: (session: GameSession) => void;
  advanceReveal: () => void;
  clearSession: () => void;
}

// ============================================================
// App-wide settings (persisted)
// ============================================================

interface SettingsState {
  settings: AppSettings;
  updateSettings: (partial: Partial<AppSettings>) => void;
  resetSettings: () => void;
}

// ============================================================
// Combined store
// ============================================================

const DEFAULT_SETTINGS: AppSettings = {
  animationsEnabled: true,
  vibrationEnabled: true,
};

type GameStore = SetupState & SessionState & SettingsState;

export const useGameStore = create<GameStore>()(
  persist(
    (set) => ({
      // ---- Setup ----
      mode: 'blind',
      selectedCategories: [],
      players: [],
      imposterCount: 1,
      randomizePlayerOrder: true,

      setMode: (mode) => set({ mode }),
      toggleCategory: (category) =>
        set((s) => ({
          selectedCategories: s.selectedCategories.includes(category)
            ? s.selectedCategories.filter((c) => c !== category)
            : [...s.selectedCategories, category],
        })),
      setSelectedCategories: (cats) => set({ selectedCategories: cats }),
      addPlayer: (name) =>
        set((s) => ({
          players: [
            ...s.players,
            { id: crypto.randomUUID(), name: name.trim() },
          ],
        })),
      removePlayer: (id) =>
        set((s) => ({ players: s.players.filter((p) => p.id !== id) })),
      updatePlayer: (id, name) =>
        set((s) => ({
          players: s.players.map((p) =>
            p.id === id ? { ...p, name: name.trim() } : p
          ),
        })),
      setImposterCount: (count) => set({ imposterCount: count }),
      setRandomizePlayerOrder: (randomizePlayerOrder) => set({ randomizePlayerOrder }),
      resetSetup: () =>
        set({ mode: 'blind', selectedCategories: [], players: [], imposterCount: 1, randomizePlayerOrder: true }),

      // ---- Session ----
      session: null,
      setSession: (session) => set({ session }),
      advanceReveal: () =>
        set((s) => {
          if (!s.session) return {};
          return {
            session: {
              ...s.session,
              currentRevealIndex: s.session.currentRevealIndex + 1,
            },
          };
        }),
      clearSession: () => set({ session: null }),

      // ---- Settings ----
      settings: DEFAULT_SETTINGS,
      updateSettings: (partial) =>
        set((s) => ({ settings: { ...s.settings, ...partial } })),
      resetSettings: () => set({ settings: DEFAULT_SETTINGS }),
    }),
    {
      name: 'impsyn-store',
      // Only persist setup preferences and settings; never persist mid-session state
      partialize: (state) => ({
        mode: state.mode,
        selectedCategories: state.selectedCategories,
        players: state.players,
        imposterCount: state.imposterCount,
        randomizePlayerOrder: state.randomizePlayerOrder,
        settings: state.settings,
      }),
    }
  )
);
