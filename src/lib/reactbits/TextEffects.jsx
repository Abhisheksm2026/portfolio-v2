import React from 'react';

/**
 * ShinyText (React Bits style) — a light sweep travels across the text.
 */
export function ShinyText({ text, className = '', speed = 4 }) {
  return (
    <span
      className={`rb-shiny ${className}`}
      style={{ '--rb-shiny-speed': `${speed}s` }}
    >
      {text}
    </span>
  );
}

/**
 * GradientText (React Bits style) — animated flowing brand gradient text.
 */
export function GradientText({ children, className = '', speed = 8 }) {
  return (
    <span
      className={`rb-gradient ${className}`}
      style={{ '--rb-grad-speed': `${speed}s` }}
    >
      {children}
    </span>
  );
}
