import { useState } from 'react';
import { portfolio, shapes } from '../app/sharedApp.ts';
import { useMotion } from '../components/Motion.tsx';
import { Shape } from '../components/Shape.tsx';

const { rescue } = portfolio;
const FACT_COLORS = ['yellow', 'pink', 'sky', 'coral'];
const BEATS_PER_SIDE = 5;

export function Rescue() {
  const { beat } = useMotion();
  // Switches by itself until someone uses the button.
  const [choice, setChoice] = useState<boolean | null>(null);
  const isAfter = choice ?? Math.floor(beat / BEATS_PER_SIDE) % 2 === 0;
  const side = isAfter ? rescue.after : rescue.before;

  return (
    <section aria-labelledby="rescue-title" className="band rescue">
      <div className="inner two">
        <div className="crash">
          <Shape clip={isAfter ? shapes.circle : shapes.jagged} color={isAfter ? 'yellow' : 'coral'} />
          <p>
            <strong>{side.value}</strong>
            <span>{side.text}</span>
          </p>
        </div>
        <div className="rescue-text">
          <h2 id="rescue-title">{rescue.title}</h2>
          <p className="lead">{rescue.text}</p>
          <button type="button" className="button on-yellow" onClick={() => setChoice(!isAfter)}>
            {isAfter ? 'Show before' : 'Show after'}
          </button>
          <ul className="facts">
            {rescue.facts.map((fact, index) => (
              <li key={fact.text}>
                <strong style={{ color: `var(--${FACT_COLORS[index % FACT_COLORS.length]})` }}>{fact.value}</strong>
                {fact.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
