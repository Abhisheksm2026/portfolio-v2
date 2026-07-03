import React from 'react';
import { motion } from 'framer-motion';

/**
 * AnimatedContent (React Bits style)
 * Generic scroll-reveal wrapper. Slides + fades content in from a
 * chosen direction with configurable distance, delay and scale.
 */
export default function AnimatedContent({
  children,
  className = '',
  direction = 'vertical', // 'vertical' | 'horizontal'
  reverse = false,
  distance = 60,
  duration = 0.8,
  delay = 0,
  scale = 1,
  once = true,
  amount = 0.25,
  style,
}) {
  const axis = direction === 'horizontal' ? 'x' : 'y';
  const offset = reverse ? -distance : distance;

  const variants = {
    hidden: { opacity: 0, [axis]: offset, scale },
    show: {
      opacity: 1,
      [axis]: 0,
      scale: 1,
      transition: { duration, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
}
