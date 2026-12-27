import type { WebSkill } from 'sharedLogic';
import { portfolio, shapes } from '../app/sharedApp.ts';
import { useMotion } from '../components/Motion.tsx';
import { Shape } from '../components/Shape.tsx';
import { usePokes } from '../components/usePokes.ts';

const COLORS = [
  ['teal', 'yellow'],
  ['red', 'bold'],
  ['pink', 'red'],
];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="band">
      <div className="inner">
        <div className="two heading">
          <h2 id="skills-title">What I do</h2>
          <p className="lead">{portfolio.profile.skillsIntro}</p>
        </div>
        <div className="skills">
          {portfolio.skills.map((skill, index) => <Skill key={skill.name} index={index} skill={skill} />)}
        </div>
      </div>
    </section>
  );
}

function Skill({ index, skill }: { index: number; skill: WebSkill }) {
  const { beat } = useMotion();
  const [pokes, poke] = usePokes();
  const [back, front] = COLORS[index % COLORS.length];
  return (
    <div className="skill" onMouseEnter={poke}>
      <div className="skill-art">
        <Shape clip={shapes.shapeAt(index + 2, beat, pokes, 4)} color={back} />
        <Shape clip={shapes.shapeAt(index + 5, beat, pokes, 4)} color={front} />
      </div>
      <h3>{skill.name}</h3>
      <p>{skill.text}</p>
      <p className="skill-tech">{skill.tech}</p>
    </div>
  );
}
