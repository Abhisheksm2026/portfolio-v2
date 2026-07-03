import React from 'react';
import { motion } from 'framer-motion';

/**
 * BlurText (React Bits style)
 * Reveals text word-by-word with a blur + rise, on enter-viewport.
 */
export default function BlurText({
  text,
  as: Tag = 'p',
  className = '',
  delay = 0,
  stagger = 0.06,
}) {
  const words = String(text).split(' ');
  const MotionTag =
    typeof Tag === 'string' ? motion[Tag] || motion.p : motion.create(Tag);

  const container = {
    hidden: {},
    show: {
      transition: { delayChildren: delay, staggerChildren: stagger },
    },
  };
  const word = {
    hidden: { opacity: 0, filter: 'blur(10px)', y: 14 },
    show: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          variants={word}
          style={{ display: 'inline-block', willChange: 'filter, transform' }}
        >
          {w}
          {i < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </MotionTag>
  );
}
