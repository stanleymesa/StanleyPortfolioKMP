import { useEffect, useState } from 'react';
import { portfolio, shapes } from '../app/sharedApp.ts';
import { Shape } from '../components/Shape.tsx';

const { profile } = portfolio;

export function Contact() {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  // Without permission nothing is copied. The address is still there to select.
  const copy = () => navigator.clipboard?.writeText(profile.email).then(() => setIsCopied(true), () => {});

  return (
    <footer id="contact" className="contact">
      <div className="inner">
        <Shape clip={shapes.cookie} color="yellow" className="contact-shape turning" />
        <div className="contact-text">
          <h2>Need an app?<br />Email me.</h2>
          <div className="buttons">
            <a className="button on-white" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="button on-bold" onClick={copy}>
              <span aria-live="polite">{isCopied ? 'Copied' : 'Copy email'}</span>
            </button>
          </div>
          <div className="contact-links">
            <span>{profile.name}, {profile.country}</span>
            <div>
              <a href={profile.githubUrl}>GitHub</a>
              <a href={profile.linkedInUrl}>LinkedIn</a>
              <a href={profile.resumeUrl}>Resume</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
