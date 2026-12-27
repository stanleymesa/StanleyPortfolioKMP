import type { WebNameTile } from 'sharedLogic';
import { imageUrl } from '../app/images.ts';
import { portfolio, shapes } from '../app/sharedApp.ts';
import { useMotion } from '../components/Motion.tsx';
import { Shape } from '../components/Shape.tsx';
import { useTheme } from '../components/Theme.tsx';
import { usePokes } from '../components/usePokes.ts';

const { profile } = portfolio;

/** The color of a letter, and of the shape behind it. */
const TONES = [
  ['white', 'ink'],
  ['teal', 'white'],
  ['red', 'ink'],
  ['sky', 'ink'],
  ['bold', 'on-bold'],
  ['pink', 'ink'],
];

/** On a phone the photo moves down, and these fill its place beside the last name. */
const FILLERS = ['red', 'teal', 'white'];

const LINKS = ['Work', 'Skills', 'Journey', 'Contact'];

export function Hero() {
  const { isStill, toggle } = useMotion();
  const theme = useTheme();
  const themeLabel = theme.isDark ? 'Light mode' : 'Dark mode';
  const motionLabel = isStill ? 'Play motion' : 'Pause motion';

  return (
    <header id="top" className="hero">
      <div className="inner">
        <nav aria-label="Main">
          <a href="#top" className="brand">{profile.name}</a>
          <div className="nav-links">
            {LINKS.map((link) => <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>)}
          </div>
          <div className="buttons">
            <button
              type="button"
              className="button on-bold icon-button"
              aria-label={themeLabel}
              title={themeLabel}
              onClick={theme.toggle}
            >
              {theme.isDark ? <SunIcon /> : <MoonIcon />}
            </button>
            <button type="button" className="button on-bold is-short" aria-label={motionLabel} onClick={toggle}>
              {isStill ? <PlayIcon /> : <PauseIcon />}
              <span>{motionLabel}</span>
            </button>
          </div>
        </nav>
        <div className="hero-grid">
          <h1>
            <span className="sr-only">{profile.name}</span>
            {profile.nameTiles.map((tile, index) => <Letter key={index} index={index} tile={tile} />)}
          </h1>
          {FILLERS.map((color, index) => <Filler key={color} index={index} color={color} />)}
          <Portrait />
          <div className="hero-text">
            <p>{profile.intro}</p>
            <div className="buttons">
              <a className="button on-teal" href="#work">See my work</a>
              <a className="button on-white" href={profile.resumeUrl}>Resume</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5l11 7-11 7Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14M16 5v14" style={{ strokeWidth: 4 }} />
    </svg>
  );
}

function Letter({ index, tile }: { index: number; tile: WebNameTile }) {
  const { beat } = useMotion();
  const [pokes, poke] = usePokes();
  const [background, color] = TONES[(index * 5 + (tile.row - 1) * 2) % TONES.length];
  return (
    <span className="tile" aria-hidden="true" onMouseEnter={poke} style={{ gridRow: tile.row, gridColumn: tile.column }}>
      <Shape
        clip={shapes.shapeAt(index, beat, pokes, 4)}
        color={background}
        style={{ color: `var(--${color})` }}
      >
        {tile.letter}
      </Shape>
    </span>
  );
}

function Filler({ index, color }: { index: number; color: string }) {
  const { beat } = useMotion();
  return (
    <span className="tile filler" style={{ gridRow: 2, gridColumn: index + 5 }}>
      <Shape clip={shapes.shapeAt(index + 4, beat, 0, 4)} color={color} />
    </span>
  );
}

function Portrait() {
  const { beat } = useMotion();
  const [pokes, poke] = usePokes();
  return (
    <div className="portrait" onMouseEnter={poke}>
      <Shape clip={shapes.portraitAt(beat, pokes)} color="red">
        <img src={imageUrl(profile.portrait.name)} alt={profile.portrait.description} />
      </Shape>
    </div>
  );
}
