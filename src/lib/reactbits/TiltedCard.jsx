import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * TiltedCard (React Bits style)
 * True 3D tilt that tracks the pointer with spring physics, plus a moving
 * glare highlight and subtle lift. This is the "3D graphical card animation"
 * primitive reused by Skills and Connect.
 */
export default function TiltedCard({
  children,
  className = '',
  max = 14, // max tilt degrees
  scale = 1.04,
  glare = true,
  style,
}) {
  const ref = useRef(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 200, damping: 18, mass: 0.4 };
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const s = useSpring(1, spring);

  const glareX = useTransform(px, [0, 1], ['0%', '100%']);
  const glareY = useTransform(py, [0, 1], ['0%', '100%']);
  const glareOpacity = useSpring(0, { stiffness: 150, damping: 20 });
  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.9), rgba(255,255,255,0) 55%)`
  );

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const handleEnter = () => {
    s.set(scale);
    glareOpacity.set(0.35);
  };
  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
    s.set(1);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`rb-tilt ${className}`}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        rotateX: rx,
        rotateY: ry,
        scale: s,
        transformPerspective: 900,
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      <div style={{ transform: 'translateZ(40px)', transformStyle: 'preserve-3d' }}>
        {children}
      </div>
      {glare && (
        <motion.span
          aria-hidden="true"
          className="rb-tilt__glare"
          style={{
            opacity: glareOpacity,
            background: glareBg,
          }}
        />
      )}
    </motion.div>
  );
}
