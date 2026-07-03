import React from 'react';
import { AnimatedContent, TiltedCard, SpotlightCard } from '../../lib/reactbits';
import { SplitText } from '../../lib/reactbits';
import asset from '../../lib/asset';
import './Skills.css';

const TECH = [
  { name: 'Figma', role: 'Design', icon: asset('/images/figma-icon.png') },
  { name: 'Adobe Express', role: 'Creative', icon: asset('/images/adobe-express-icon.png') },
  { name: 'Miro', role: 'Collaboration', icon: asset('/images/miro-icon.png') },
  { name: 'React', role: 'Frontend', icon: asset('/images/react-icon.png') },
  { name: 'MongoDB', role: 'Database', icon: asset('/images/mongodb-icon.png') },
  { name: 'Express.js', role: 'Backend', icon: asset('/images/express-icon.png') },
  { name: 'Node.js', role: 'Runtime', icon: asset('/images/nodejs-icon.png') },
];

const Skills = () => {
  return (
    <section id="skills" className="section skills">
      <div className="section-head">
        <span className="eyebrow">01 — Toolkit</span>
        <SplitText as="h2" className="section-title" text="Technologies I work with" splitType="words" stagger={0.05} />
      </div>

      <div className="tech-grid">
        {TECH.map((tech, i) => (
          <AnimatedContent key={tech.name} delay={i * 0.07} distance={50} scale={0.9}>
            <TiltedCard max={18} scale={1.05}>
              <SpotlightCard className="tech-card">
                <div className="tech-icon-wrap">
                  <img src={tech.icon} alt={tech.name} className="tech-icon-img" />
                </div>
                <div className="tech-name">{tech.name}</div>
                <div className="tech-role">{tech.role}</div>
              </SpotlightCard>
            </TiltedCard>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
};

export default Skills;
