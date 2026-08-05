import type { CategoryData, GameMode, GameSession, Player } from '../types';
import { secureShuffle, secureRandomPick } from './shuffle';

/**
 * Build a full GameSession from setup params.
 *
 * @param mode      - 'blind' | 'similar'
 * @param categories - all loaded CategoryData objects for selected categories
 * @param players   - player list (order will be shuffled)
 * @param imposterCount - number of imposters to assign
 */
export function buildGameSession(
  mode: GameMode,
  categories: CategoryData[],
  players: Player[],
  imposterCount: number,
  randomizePlayerOrder: boolean = true
): GameSession {
  if (categories.length === 0) throw new Error('No categories available.');
  if (players.length < 3) throw new Error('Need at least 3 players.');
  if (imposterCount >= players.length - imposterCount)
    throw new Error('Too many imposters.');

  // 1. Pick a random category
  const category = secureRandomPick(categories);

  // 2. Pick word / pair
  let crewWord: string;
  let imposterWord: string;

  if (mode === 'blind') {
    if (category.words.length === 0)
      throw new Error(`Category "${category.category}" has no words.`);
    crewWord = secureRandomPick(category.words);
    imposterWord = 'You are the Imposter';
  } else {
    if (category.pairs.length === 0)
      throw new Error(`Category "${category.category}" has no pairs.`);
    const pair = secureRandomPick(category.pairs);
    crewWord = pair.crew;
    imposterWord = pair.imposter;
  }

  // 3. Decide player order
  const orderedPlayers = randomizePlayerOrder ? secureShuffle(players) : [...players];

  // 4. Assign imposters (first N of shuffled indices are imposters)
  const imposterIndices = new Set(
    secureShuffle([...Array(orderedPlayers.length).keys()]).slice(0, imposterCount)
  );

  const reveals = orderedPlayers.map((player, idx) => {
    const isImposter = imposterIndices.has(idx);
    return {
      player,
      role: (isImposter ? 'imposter' : 'crew') as 'crew' | 'imposter',
      word: isImposter ? imposterWord : crewWord,
    };
  });

  return {
    mode,
    category: category.category,
    crewWord,
    imposterWord,
    reveals,
    currentRevealIndex: 0,
  };
}
