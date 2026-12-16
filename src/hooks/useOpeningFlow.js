import { useCallback, useState } from 'react';

/** @typedef {'waiting' | 'approaching' | 'monogram' | 'breaking' | 'complete'} OpeningPhase */

export function useOpeningFlow() {
  const [phase, setPhase] = useState(/** @type {OpeningPhase} */ ('waiting'));

  const begin = useCallback(() => {
    if (phase !== 'waiting') return;
    setPhase('approaching');
  }, [phase]);

  const advanceToMonogram = useCallback(() => {
    setPhase((p) => (p === 'approaching' ? 'monogram' : p));
  }, []);

  const advanceToBreaking = useCallback(() => {
    setPhase((p) => (p === 'monogram' ? 'breaking' : p));
  }, []);

  const complete = useCallback(() => {
    setPhase('complete');
  }, []);

  return {
    phase,
    begin,
    advanceToMonogram,
    advanceToBreaking,
    complete,
    isComplete: phase === 'complete',
  };
}
