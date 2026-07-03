import React, { useRef, useState } from 'react';

/**
 * SpotlightCard (React Bits style)
 * A card with a soft radial spotlight that follows the cursor, revealing a
 * blue/lilac glow against the white surface.
 */
export default function SpotlightCard({
  children,
  className = '',
  color = 'rgba(89, 150, 255, 0.18)',
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      className={`rb-spotlight ${className}`}
      onMouseMove={handleMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      <span
        className="rb-spotlight__glow"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, ${color}, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div className="rb-spotlight__content">{children}</div>
    </div>
  );
}
