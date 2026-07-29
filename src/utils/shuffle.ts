/**
 * Secure Fisher-Yates shuffle using crypto.getRandomValues for unbiased randomness.
 * Returns a NEW shuffled array; does not mutate the original.
 */
export function secureShuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    const j = array[0] % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Pick a random element from an array using crypto.getRandomValues.
 */
export function secureRandomPick<T>(arr: T[]): T {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return arr[array[0] % arr.length];
}
