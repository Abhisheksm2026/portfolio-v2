import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SplitText (React Bits style)
 * Splits text into characters or words and reveals them with a staggered
 * GSAP timeline triggered on scroll.
 */
export default function SplitText({
  text,
  as: Tag = 'span',
  className = '',
  splitType = 'chars', // 'chars' | 'words'
  delay = 0,
  stagger = 0.03,
  duration = 0.8,
  y = 40,
  start = 'top 85%',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll('[data-split]');

    const ctx = gsap.context(() => {
      gsap.set(targets, { yPercent: 120, opacity: 0 });
      gsap.to(targets, {
        yPercent: 0,
        opacity: 1,
        duration,
        delay,
        ease: 'power4.out',
        stagger,
        scrollTrigger: { trigger: el, start },
      });
    }, el);

    return () => ctx.revert();
  }, [text, delay, stagger, duration, start]);

  const units =
    splitType === 'words' ? String(text).split(' ') : String(text).split('');

  return (
    <Tag ref={ref} className={`rb-split ${className}`} aria-label={text}>
      {units.map((u, i) => (
        <span className="rb-split__mask" key={i} aria-hidden="true">
          <span className="rb-split__unit" data-split>
            {u === ' ' ? '\u00A0' : u}
          </span>
          {splitType === 'words' && i < units.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
