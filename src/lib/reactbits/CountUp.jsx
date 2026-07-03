import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * CountUp (React Bits style)
 * Counts from 0 to `to` when the element scrolls into view.
 * Supports a suffix/prefix (e.g. "+", "%").
 */
export default function CountUp({
  to,
  from = 0,
  duration = 1.8,
  prefix = '',
  suffix = '',
  className = '',
}) {
  const ref = useRef(null);
  const [val, setVal] = useState(from);

  useEffect(() => {
    const el = ref.current;
    const obj = { n: from };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        n: to,
        duration,
        ease: 'power2.out',
        onUpdate: () => setVal(Math.round(obj.n)),
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [to, from, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}
