import { useState } from 'react';
import { useMotion } from './Motion.tsx';

/** How often someone pointed at a shape, and what to call when they do. Each time, the shape changes at once. */
export function usePokes(): [number, () => void] {
  const { isStill } = useMotion();
  const [pokes, setPokes] = useState(0);
  return [pokes, () => !isStill && setPokes((it) => it + 1)];
}
