import { portfolio, shapes } from '../app/sharedApp.ts';
import { useMotion } from '../components/Motion.tsx';
import { Screens } from '../components/Screens.tsx';
import { Shape } from '../components/Shape.tsx';
import { usePokes } from '../components/usePokes.ts';
import { useSwap } from '../components/useSwap.ts';

const project = portfolio.mainProject;
const DESKTOP = shapes.roundedRectangle(3, 1.6);
const PHONE = shapes.roundedRectangle(14, 400 / 854);
const PLATFORM_COLORS = ['plum', 'rose', 'white'];

export function MainProject() {
  const { beat } = useMotion();
  const { chosen, shown, choose, isFolded } = useSwap();

  return (
    <section id="work" aria-labelledby="work-title" className="band main-project">
      <div className="inner">
        <div className="two heading">
          <div>
            <p className="label">{project.label}</p>
            <h2 id="work-title">{project.name}</h2>
          </div>
          <p className="lead">{project.text}</p>
        </div>

        <div role="group" aria-label="Choose a screen" className="buttons screen-tabs">
          {project.screens.map((screen, index) => (
            <button
              key={screen.label}
              type="button"
              className="button"
              aria-pressed={index === chosen}
              onClick={() => choose(index)}
            >
              {screen.label}
            </button>
          ))}
        </div>

        <div className="stage">
          <Shape clip={shapes.shapeAt(2, beat, 0, 5)} color="rose" className="stage-shape" />
          <Shape clip={isFolded ? shapes.clover : DESKTOP} color="plum" className="desktop">
            <Screens images={project.screens.map((it) => it.desktop)} shown={shown} />
          </Shape>
          <Shape clip={isFolded ? shapes.burst : PHONE} color="phone" className="phone">
            <Screens images={project.screens.map((it) => it.phone)} shown={shown} />
          </Shape>
        </div>
        <p className="caption">{project.screens[shown].text} {project.screensNote}</p>

        <div className="two core">
          <div className="core-shape">
            <Shape clip={shapes.cookie} color="plum" className="turning" />
            <p>One shared<br />Kotlin core</p>
          </div>
          <div className="platforms">
            <p className="lead">{project.coreText}</p>
            {project.platforms.map((platform, index) => (
              <Platform key={platform.name} index={index} name={platform.name} text={platform.text} />
            ))}
            <p className="caption">{project.stack}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Platform({ index, name, text }: { index: number; name: string; text: string }) {
  const { beat } = useMotion();
  const [pokes, poke] = usePokes();
  return (
    <div className="platform" onMouseEnter={poke}>
      <Shape clip={shapes.shapeAt(index + 1, beat, pokes, 4)} color={PLATFORM_COLORS[index]} />
      <div>
        <h3>{name}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}
