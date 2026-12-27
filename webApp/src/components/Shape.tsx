import type { CSSProperties, ReactNode } from 'react';

interface ShapeProps {
  /** One of the shapes from Kotlin. A new one morphs out of the one before. */
  clip: string;
  /** A color of the theme, such as "teal". */
  color: string;
  className?: string;
  style?: CSSProperties;
  /** Shapes without content are only decoration, so a screen reader skips them. */
  children?: ReactNode;
}

export function Shape({ clip, color, className = '', style, children }: ShapeProps) {
  return (
    <span
      className={`shape ${className}`}
      style={{ ...style, clipPath: clip, backgroundColor: `var(--${color})` }}
      aria-hidden={children === undefined || undefined}
    >
      {children}
    </span>
  );
}
