import React from 'react';
import { AnimatedContent, TiltedCard, SplitText } from '../../lib/reactbits';
import asset from '../../lib/asset';
import './Connect.css';

const PLATFORMS = [
  { name: 'Behance', url: 'https://www.behance.net/AbhishekMalangaonkar', icon: asset('/images/behance-icon.jpg') },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/abhishek-malangaonkar-a87206109/', icon: asset('/images/linkedin-icon.jpg') },
  { name: 'Instagram', url: 'https://www.instagram.com/', icon: asset('/images/instagram-icon.jpg') },
  { name: 'Facebook', url: 'https://facebook.com/AbhiShek%20Malangaonkar', icon: asset('/images/facebook-icon.jpg') },
  { name: 'Twitter', url: 'https://x.com/AbhishekMa43791', icon: asset('/images/twitter-icon.jpg') },
  { name: 'Dribbble', url: 'https://dribbble.com/Abhisheksm8888', icon: asset('/images/dribbble-icon.jpg') },
  { name: 'Medium', url: 'https://medium.com/@amalangaonkar75', icon: asset('/images/medium-icon.jpg') },
  { name: 'GitHub', url: 'https://github.com/AbhishekSMalangaonkar', icon: asset('/images/github-icon.jpg') },
];

const Connect = () => {
  return (
    <section id="connect" className="section connect">
      <div className="section-head">
        <span className="eyebrow">06 — Elsewhere</span>
        <SplitText as="h2" className="section-title" text="Connect with me" splitType="words" stagger={0.06} />
      </div>

      <div className="connect-grid">
        {PLATFORMS.map((p, i) => (
          <AnimatedContent key={p.name} delay={i * 0.06} distance={45} scale={0.9}>
            <TiltedCard max={20} scale={1.06}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="connect-card">
                <span className="connect-icon">
                  <img src={p.icon} alt={p.name} />
                </span>
                <span className="connect-name">{p.name}</span>
                <svg className="connect-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </TiltedCard>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
};

export default Connect;
