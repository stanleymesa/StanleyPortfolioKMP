import { useEffect, useRef } from 'react';
import { shapes } from '../app/sharedApp.ts';
import { useMotion } from '../components/Motion.tsx';
import { Shape } from '../components/Shape.tsx';

const COLORS = ['yellow', 'red', 'sky', 'pink', 'white'];
const COUNT = 30;

/** A row of shapes that roll while the page scrolls. */
export function Strip() {
  const { beat, isStill } = useMotion();
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isStill) return;
    const roll = () => row.current?.style.setProperty('--roll', `${Math.round(window.scrollY / 3)}deg`);
    window.addEventListener('scroll', roll, { passive: true });
    return () => window.removeEventListener('scroll', roll);
  }, [isStill]);

  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-row" ref={row}>
        {Array.from({ length: COUNT }, (_, index) => (
          <span className="strip-item" key={index}>
            <Shape clip={shapes.shapeAt(index, beat, 0, 5)} color={COLORS[index % COLORS.length]} />
          </span>
        ))}
      </div>
    </div>
  );
}
