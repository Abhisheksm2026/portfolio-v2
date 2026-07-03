import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SplitText } from '../../lib/reactbits';
import asset from '../../lib/asset';
import './Articles.css';

const IMAGES = Array.from({ length: 11 }, (_, i) => asset(`/images/img${i + 1}.png`));

const Articles = () => {
  const [selected, setSelected] = useState(null);

  const open = (src) => {
    setSelected(src);
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
  };
  const close = () => {
    setSelected(null);
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
  };

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="articles" className="section articles">
      <div className="section-head">
        <span className="eyebrow">04 — Selected work</span>
        <SplitText as="h2" className="section-title" text="Featured writings & designs" splitType="words" stagger={0.05} />
      </div>

      <div className="masonry">
        {IMAGES.map((src, i) => (
          <motion.button
            key={src}
            className="art-card"
            onClick={() => open(src)}
            layoutId={`art-${i}`}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
          >
            <img
              src={src}
              alt={`Design work ${i + 1}`}
              loading="lazy"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <span className="art-overlay">
              <span className="art-view">View</span>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.img
              src={selected}
              alt="Full view"
              className="lightbox-img"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button className="lightbox-close" onClick={close} aria-label="Close">
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Articles;
