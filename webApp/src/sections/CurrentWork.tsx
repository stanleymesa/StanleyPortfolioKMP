import { portfolio, shapes } from '../app/sharedApp.ts';
import { useMotion } from '../components/Motion.tsx';
import { Screens } from '../components/Screens.tsx';
import { Shape } from '../components/Shape.tsx';
import { useSwap } from '../components/useSwap.ts';

const work = portfolio.currentWork;
const TABLET = shapes.roundedRectangle(3.4, 1.68);

export function CurrentWork() {
  const { beat } = useMotion();
  const { chosen, shown, choose, isFolded } = useSwap();

  return (
    <section aria-labelledby="current-title" className="band current-work">
      <div className="inner">
        <div className="two heading">
          <div>
            <p className="label">{work.label}</p>
            <h2 id="current-title">{work.name}</h2>
          </div>
          <p className="lead">{work.text}</p>
        </div>

        <div className="two visit">
          <div className="steps" role="group" aria-label="Choose a step of the visit">
            {work.steps.map((step, index) => {
              const isChosen = index === chosen;
              return (
                <button
                  key={step.label}
                  type="button"
                  className="step"
                  aria-pressed={isChosen}
                  onClick={() => choose(index)}
                >
                  <span aria-hidden="true">
                    <Shape
                      clip={isChosen ? shapes.burst : shapes.shapeAt(index + 1, beat, 0, 4)}
                      color={isChosen ? 'violet' : 'white'}
                      className="step-shape"
                    >
                      {index + 1}
                    </Shape>
                  </span>
                  <span className="step-label">{step.label}</span>
                </button>
              );
            })}
          </div>
          <div className="tablet-stage">
            <Shape clip={shapes.shapeAt(4, beat, 0, 5)} color="violet" className="tablet-shape" />
            <Shape clip={isFolded ? shapes.flower : TABLET} color="aubergine" className="tablet">
              <Screens images={work.steps.map((it) => it.image)} shown={shown} />
            </Shape>
          </div>
        </div>
        <p className="caption visit-caption">{work.steps[shown].text} {work.stepsNote}</p>
      </div>
    </section>
  );
}
