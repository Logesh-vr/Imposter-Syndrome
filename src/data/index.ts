/**
 * Category Registry
 * ─────────────────
 * To add a new category:
 *   1. Create a new JSON file in src/data/
 *   2. Add one entry to the CATEGORY_REGISTRY array below.
 *   3. That's it — the rest of the app picks it up automatically.
 */

import type { CategoryData } from '../types';

// Eagerly import all category JSON files.
// Vite resolves these at build time and bundles them — no network needed.
import pokemonData from './pokemon.json';
import clashRoyaleData from './clash-royale.json';
import marvelData from './marvel.json';
import ben10Data from './ben10.json';
import foodData from './food.json';
import objectsData from './objects.json';
import famousPlacesData from './famous-places.json';
import animalsData from './animals.json';
import mobileGamesData from './mobile-games.json';
import animeData from './anime.json';
import sportsData from './sports.json';
import professionsData from './professions.json';
import indianCelebritiesData from './indian-celebrities.json';
import tamilActorsData from './tamil-actors.json';
import tamilMoviesData from './tamil-movies.json';
import cricketersData from './cricketers.json';
import appsData from './apps.json';

export interface CategoryMeta {
  id: string;
  label: string;
  emoji: string;
  data: CategoryData;
}

export const CATEGORY_REGISTRY: CategoryMeta[] = [
  { id: 'pokemon',       label: 'Pokémon',            emoji: '🔴', data: pokemonData as CategoryData },
  { id: 'clash-royale',  label: 'Clash Royale',        emoji: '⚔️', data: clashRoyaleData as CategoryData },
  { id: 'marvel',        label: 'Marvel',              emoji: '🦸', data: marvelData as CategoryData },
  { id: 'ben10',         label: 'Ben 10 Aliens',       emoji: '👽', data: ben10Data as CategoryData },
  { id: 'food',          label: 'Food',                emoji: '🍕', data: foodData as CategoryData },
  { id: 'objects',       label: 'Objects',             emoji: '🪑', data: objectsData as CategoryData },
  { id: 'famous-places', label: 'Famous Places',       emoji: '🗺️', data: famousPlacesData as CategoryData },
  { id: 'animals',       label: 'Animals',             emoji: '🐯', data: animalsData as CategoryData },
  { id: 'mobile-games',  label: 'Mobile Games',        emoji: '🎮', data: mobileGamesData as CategoryData },
  { id: 'anime',               label: 'Famous Anime',              emoji: '⛩️', data: animeData as CategoryData },
  { id: 'sports',              label: 'Sports',                    emoji: '⚽', data: sportsData as CategoryData },
  { id: 'professions',         label: 'Professions',               emoji: '💼', data: professionsData as CategoryData },
  { id: 'indian-celebrities',  label: 'Indian Celebrities',        emoji: '🌟', data: indianCelebritiesData as CategoryData },
  { id: 'tamil-actors',        label: 'Tamil Actors & Actresses',  emoji: '🎬', data: tamilActorsData as CategoryData },
  { id: 'tamil-movies',        label: 'Famous Tamil Movies',       emoji: '🎥', data: tamilMoviesData as CategoryData },
  { id: 'cricketers',          label: 'Famous Cricketers',         emoji: '🏏', data: cricketersData as CategoryData },
  { id: 'apps',                label: 'Popular Apps & Media',      emoji: '📱', data: appsData as CategoryData },
];

/** Get CategoryData objects for an array of category IDs */
export function getCategoriesById(ids: string[]): CategoryData[] {
  return CATEGORY_REGISTRY.filter((c) => ids.includes(c.id)).map((c) => c.data);
}
