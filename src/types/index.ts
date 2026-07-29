// ============================================================
// Shared TypeScript types for Imposter Syndrome
// ============================================================

export type GameMode = 'blind' | 'similar';

// --- Category Data -----------------------------------------------------------

export interface CategoryData {
  category: string;
  /** Used by Blind mode */
  words: string[];
  /** Used by Similar Words mode */
  pairs: SimilarPair[];
}

export interface SimilarPair {
  crew: string;
  imposter: string;
}

// --- Player ------------------------------------------------------------------

export interface Player {
  id: string;
  name: string;
}

// --- Role assignment per player ----------------------------------------------

export type PlayerRole = 'crew' | 'imposter';

export interface PlayerReveal {
  player: Player;
  role: PlayerRole;
  /** The word shown to this player */
  word: string;
}

// --- Game Session ------------------------------------------------------------

export interface GameSession {
  mode: GameMode;
  category: string;
  /** The main crew word */
  crewWord: string;
  /** The imposter word (same as crewWord in blind mode) */
  imposterWord: string;
  reveals: PlayerReveal[];
  currentRevealIndex: number;
}

// --- Settings ----------------------------------------------------------------

export interface AppSettings {
  animationsEnabled: boolean;
  vibrationEnabled: boolean;
}
