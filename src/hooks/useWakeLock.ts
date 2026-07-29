import { useEffect, useRef } from 'react';

/**
 * Requests a Screen Wake Lock so the display stays on during the reveal phase.
 * Automatically re-acquires on visibility change.
 * The lock is released when `active` becomes false.
 */
export function useWakeLock(active: boolean) {
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  const acquire = async () => {
    if (!('wakeLock' in navigator)) return;
    try {
      wakeLockRef.current = await (navigator as Navigator & { wakeLock: { request: (type: string) => Promise<WakeLockSentinel> } }).wakeLock.request('screen');
    } catch {
      // Wake Lock not granted — non-fatal
    }
  };

  const release = async () => {
    if (wakeLockRef.current) {
      await wakeLockRef.current.release();
      wakeLockRef.current = null;
    }
  };

  useEffect(() => {
    if (active) {
      acquire();
    } else {
      release();
    }

    const handleVisibility = () => {
      if (active && document.visibilityState === 'visible') {
        acquire();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (!active) release();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
}
