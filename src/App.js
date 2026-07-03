import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Skills from './components/Skills/Skills';
import WorkExperience from './components/WorkExperience/WorkExperience';
import Certifications from './components/Certifications/Certifications';
import Articles from './components/Articles/Articles';
import Contact from './components/Contact/Contact';
import Connect from './components/Connect/Connect';
import ThreeBackground from './components/ThreeBackground/ThreeBackground';
import Footer from './components/Footer/Footer';
import useSmoothScroll from './hooks/useSmoothScroll';
import './lib/reactbits/reactbits.css';
import './styles/global.css';

const SECTIONS = [
  'home',
  'skills',
  'work-experience',
  'certifications',
  'articles',
  'contact',
  'connect',
];

const App = () => {
  const [activeSection, setActiveSection] = useState('home');

  useSmoothScroll();

  const scrollToSection = useCallback((sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(section, { offset: -70 });
    } else {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveSection(sectionId);
  }, []);

  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 120;
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < bottom) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <div className="app">
      <ThreeBackground />
      <Header activeSection={activeSection} scrollToSection={scrollToSection} />
      <main className="main-content">
        <Hero scrollToSection={scrollToSection} />
        <Skills />
        <WorkExperience />
        <Certifications />
        <Articles />
        <Contact />
        <Connect />
      </main>
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
};

export default App;
