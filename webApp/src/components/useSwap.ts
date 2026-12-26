import { useEffect, useState } from 'react';
import { useMotion } from './Motion.tsx';

const FOLD_MILLIS = 480;

/**
 * Switches between screens that sit in a shape. The shape folds up, and opens again with the new screen.
 * [chosen] changes at once, and [shown] once the shape is folded.
 */
export function useSwap() {
  const { isStill } = useMotion();
  const [chosen, choose] = useState(0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (chosen === shown) return;
    const timer = setTimeout(() => setShown(chosen), isStill ? 0 : FOLD_MILLIS);
    return () => clearTimeout(timer);
  }, [chosen, shown, isStill]);

  return { chosen, shown, choose, isFolded: chosen !== shown && !isStill };
}
