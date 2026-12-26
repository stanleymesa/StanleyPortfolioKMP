import type { WebProject } from 'sharedLogic';
import { useState } from 'react';
import { imageUrl } from '../app/images.ts';
import { portfolio, shapes } from '../app/sharedApp.ts';
import { useMotion } from '../components/Motion.tsx';
import { Shape } from '../components/Shape.tsx';

const COLORS = ['pink', 'red', 'yellow', 'teal', 'violet', 'red', 'pink', 'teal'];

export function Projects() {
  return (
    <section aria-labelledby="projects-title" className="band projects">
      <div className="inner">
        <h2 id="projects-title">More apps I built</h2>
        <div className="shelf">
          {portfolio.projects.map((project, index) => (
            <Card key={project.name} index={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ index, project }: { index: number; project: WebProject }) {
  const { beat } = useMotion();
  const [isOpen, setIsOpen] = useState(false);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return (
    <article className="card" onMouseEnter={open} onMouseLeave={close} onFocus={open} onBlur={close}>
      <Shape clip={isOpen ? shapes.square : shapes.cardAt(index, beat)} color={COLORS[index % COLORS.length]}>
        <img src={imageUrl(project.image)} alt={`${project.name} screens`} loading="lazy" />
      </Shape>
      <h3>{project.name}</h3>
      <p>{project.text}</p>
      <p className="card-tech">{project.tech}</p>
      <div className="card-links">
        {project.links.map((link) => (
          <a key={link.url} href={link.url} aria-label={`${project.name}, ${link.label}`}>{link.label}</a>
        ))}
      </div>
    </article>
  );
}
