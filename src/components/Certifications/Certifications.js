import React from 'react';
import { motion } from 'framer-motion';
import { Magnet, SplitText } from '../../lib/reactbits';
import './Certifications.css';

const CERTS = [
  'UI/UX Design Advance Global Certification',
  'Certified in Google Analytics',
  'Frontend Development',
  'Masters ChatGPT',
  'AI Fluency: Framework & Foundations (Anthropic)',
  'Claude Code in Action',
  'Introduction to Claude Cowork (Anthropic)',
  'Claude Code 101',
  'Claude 101 (Anthropic)',
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const chip = {
  hidden: { opacity: 0, scale: 0.7, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 380, damping: 22 },
  },
};

const Certifications = () => {
  return (
    <section id="certifications" className="section certs">
      <div className="section-head">
        <span className="eyebrow">03 — Credentials</span>
        <SplitText as="h2" className="section-title" text="Certifications" splitType="chars" stagger={0.03} />
      </div>

      <motion.div
        className="cert-grid"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {CERTS.map((cert, i) => (
          <motion.div variants={chip} key={i}>
            <Magnet strength={0.25} radius={80}>
              <div className="cert-item">
                <span className="cert-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="8" r="5" />
                    <path d="M8.5 12.5 7 22l5-2.5L17 22l-1.5-9.5" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="cert-text">{cert}</span>
              </div>
            </Magnet>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Certifications;
