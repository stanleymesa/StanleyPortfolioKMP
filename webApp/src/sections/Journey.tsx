import type { WebJob } from 'sharedLogic';
import { portfolio, shapes } from '../app/sharedApp.ts';
import { useMotion } from '../components/Motion.tsx';
import { Shape } from '../components/Shape.tsx';
import { usePokes } from '../components/usePokes.ts';

/** The color of the shape and of the year on it, and how far the row moves in. Together the rows form a bend. */
const LOOKS = [
  ['red', 'ink', '0%'],
  ['teal', 'white', '7%'],
  ['pink', 'ink', '14%'],
  ['sky', 'ink', '21%'],
  ['quiet', 'white', '14%'],
  ['yellow', 'ink', '7%'],
];

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="band journey">
      <div className="inner">
        <h2 id="journey-title">My journey</h2>
        <div className="jobs">
          {portfolio.journey.map((job, index) => <Job key={job.role} index={index} job={job} />)}
        </div>
        <p className="lead certificates">
          <strong>Certificates:</strong> {portfolio.profile.certificates}
        </p>
      </div>
    </section>
  );
}

function Job({ index, job }: { index: number; job: WebJob }) {
  const { beat } = useMotion();
  const [pokes, poke] = usePokes();
  const [background, color, indent] = LOOKS[index % LOOKS.length];
  return (
    <div className="job" onMouseEnter={poke} style={{ marginLeft: indent }}>
      <Shape clip={shapes.shapeAt(index, beat, pokes, 5)} color={background} style={{ color: `var(--${color})` }}>
        <strong>{job.year}</strong>
      </Shape>
      <div className="job-text">
        <h3>{job.role}</h3>
        <p className="job-place">{job.place}</p>
        <p>{job.text}</p>
      </div>
    </div>
  );
}
