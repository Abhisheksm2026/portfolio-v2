import React, { useState } from 'react';
import { AnimatedContent, GradientText } from '../../lib/reactbits';
import './Footer.css';

const LINKS = [
  ['Home', 'home'],
  ['Skills', 'skills'],
  ['Experience', 'work-experience'],
  ['Certifications', 'certifications'],
  ['Contact', 'contact'],
  ['Connect', 'connect'],
];

const Footer = ({ scrollToSection }) => {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <AnimatedContent className="footer-col footer-brand" distance={30}>
          <span className="footer-logo">
            <GradientText speed={6}>Abhishek M.</GradientText>
          </span>
          <p className="footer-desc">
            Creative UI/UX &amp; brand designer passionate about visual storytelling
            and building experiences users love.
          </p>
        </AnimatedContent>

        <AnimatedContent className="footer-col" distance={30} delay={0.1}>
          <h4>Navigate</h4>
          <ul className="footer-links">
            {LINKS.map(([label, id]) => (
              <li key={id}>
                <button onClick={() => scrollToSection && scrollToSection(id)}>{label}</button>
              </li>
            ))}
          </ul>
        </AnimatedContent>

        <AnimatedContent className="footer-col" distance={30} delay={0.2}>
          <h4>Newsletter</h4>
          <p className="footer-desc">Occasional notes on design &amp; craft.</p>
          <form className="newsletter" onSubmit={submit}>
            <input
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
              required
            />
            <button type="submit" aria-label="Subscribe">
              {sent ? '✓' : '→'}
            </button>
          </form>
          {sent && <span className="newsletter-note">Thanks — you&rsquo;re on the list.</span>}
        </AnimatedContent>
      </div>

      <div className="footer-bottom">
        <p>© {year} Abhishek Malangaonkar. All rights reserved.</p>
        <p className="footer-made">Designed &amp; built with React · GSAP · Three.js</p>
      </div>
    </footer>
  );
};

export default Footer;
