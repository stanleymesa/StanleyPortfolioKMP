import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { shapes } from '../app/sharedApp.ts';

interface Motion {
  /** Counts up while the page moves. The shapes follow it. */
  beat: number;
  /** Nothing moves by itself, because the visitor or their device asked for that. */
  isStill: boolean;
  toggle: () => void;
}

const MotionContext = createContext<Motion | null>(null);

const REDUCED = '(prefers-reduced-motion: reduce)';

export function MotionProvider({ children }: { children: ReactNode }) {
  const [beat, setBeat] = useState(0);
  const [isStill, setIsStill] = useState(() => matchMedia(REDUCED).matches);

  useEffect(() => {
    const media = matchMedia(REDUCED);
    const follow = () => setIsStill(media.matches);
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, []);

  useEffect(() => {
    if (isStill) return;
    const timer = setInterval(() => {
      if (!document.hidden) setBeat((it) => it + 1);
    }, shapes.beatMillis);
    return () => clearInterval(timer);
  }, [isStill]);

  const motion = useMemo(() => ({ beat, isStill, toggle: () => setIsStill((it) => !it) }), [beat, isStill]);

  return (
    <MotionContext.Provider value={motion}>
      <div className={isStill ? 'page still' : 'page'}>{children}</div>
    </MotionContext.Provider>
  );
}

export function useMotion(): Motion {
  const motion = useContext(MotionContext);
  if (!motion) throw new Error('useMotion needs a MotionProvider');
  return motion;
}
