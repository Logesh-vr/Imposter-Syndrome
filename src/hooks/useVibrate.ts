import { useCallback } from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Returns a `vibrate` function that triggers a short haptic pulse
 * only if vibration is enabled in settings and the API is available.
 */
export function useVibrate() {
  const vibrationEnabled = useGameStore((s) => s.settings.vibrationEnabled);

  const vibrate = useCallback(
    (pattern: number | number[] = 80) => {
      if (vibrationEnabled && 'vibrate' in navigator) {
        navigator.vibrate(pattern);
      }
    },
    [vibrationEnabled]
  );

  return vibrate;
}
