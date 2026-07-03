import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Magnet } from '../../lib/reactbits';
import './Header.css';

const NAV = ['home', 'skills', 'work-experience', 'certifications', 'contact', 'connect'];

const label = (name) => {
  if (name === 'home') return 'Home';
  if (name === 'work-experience') return 'Experience';
  return name.charAt(0).toUpperCase() + name.slice(1);
};

const Header = ({ activeSection, scrollToSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (section) => {
    scrollToSection(section);
    setMenuOpen(false);
  };

  return (
    <motion.header
      className={`header ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-container">
        <button className="brand" onClick={() => go('home')} aria-label="Go home">
          <span className="brand-mark">AM</span>
          <span className="brand-word">Abhishek</span>
        </button>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV.map((section) => (
            <Magnet key={section} strength={0.4} radius={90}>
              <button
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
                onClick={() => go(section)}
              >
                {label(section)}
                {activeSection === section && (
                  <motion.span className="nav-pill" layoutId="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                )}
              </button>
            </Magnet>
          ))}
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
