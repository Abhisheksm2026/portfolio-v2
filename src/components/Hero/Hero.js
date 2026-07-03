import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { SplitText, TiltedCard, CountUp, ShinyText, GradientText } from '../../lib/reactbits';
import asset from '../../lib/asset';
import './Hero.css';

const STATS = [
  { to: 5, suffix: '+', label: 'Years Experience' },
  { to: 20, suffix: '+', label: 'Projects Delivered' },
  { to: 99, suffix: '%', label: 'Client Satisfaction' },
  { to: 10, suffix: '+', label: 'Clients Worldwide' },
];

const Hero = ({ scrollToSection }) => {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.6 })
        .from('.hero-visual', { scale: 0.85, opacity: 0, duration: 1.1 }, '-=0.2')
        .from(
          '.hero-desc',
          { y: 24, opacity: 0, duration: 0.9 },
          '-=0.5'
        )
        .from(
          '.hero-cta > *',
          { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 },
          '-=0.4'
        );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero-section" ref={root}>
      <div className="hero-container">
        <div className="hero-text">
          <span className="eyebrow hero-eyebrow">UI/UX &amp; Brand Designer</span>

          <h1 className="hero-title">
            <span className="hero-greeting">Hey, I&rsquo;m</span>
            <SplitText as="span" className="hero-name" text="Abhishek" splitType="chars" stagger={0.04} />
            <SplitText as="span" className="hero-name hero-name--last" text="Malangaonkar" splitType="chars" stagger={0.028} delay={0.15} />
          </h1>

          <div className="hero-tagline">
            <GradientText speed={7}>Crafting user-centric digital products</GradientText>
          </div>

          <p className="hero-desc">
            Globally certified UI/UX designer with 5+ years turning complex
            requirements into intuitive, visually engaging interfaces &mdash; from
            research and wireframing to high-fidelity prototyping and front-end in
            React, Tailwind and Figma.
          </p>

          <div className="hero-cta">
            <button className="btn btn--primary" onClick={() => scrollToSection('work-experience')}>
              <ShinyText text="View my work" speed={5} />
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="btn btn--ghost" onClick={() => scrollToSection('connect')}>
              Let&rsquo;s connect
            </button>
          </div>

          <div className="stats-container">
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat-number">
                  <CountUp to={s.to} suffix={s.suffix} />
                </span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <motion.div
            className="hero-float"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <TiltedCard className="profile-card" max={16} scale={1.03}>
              <div className="profile-glow" />
              <img src={asset("/images/profile.jpg")} alt="Abhishek Malangaonkar" />
              <div className="profile-badge">
                <span className="dot" /> Available for work
              </div>
            </TiltedCard>
          </motion.div>
          <span className="orbit orbit--1" />
          <span className="orbit orbit--2" />
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span />
      </div>
    </section>
  );
};

export default Hero;
