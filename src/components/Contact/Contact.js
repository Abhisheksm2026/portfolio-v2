import React from 'react';
import { AnimatedContent, Magnet, SplitText } from '../../lib/reactbits';
import './Contact.css';

const ITEMS = [
  {
    label: 'Email',
    value: 'abhishekmalangaonkar4@gmail.com',
    href: 'mailto:abhishekmalangaonkar4@gmail.com',
    icon: (
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    ),
  },
  {
    label: 'Phone',
    value: '+91 88880 88430',
    href: 'tel:+918888088430',
    icon: (
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    ),
  },
  {
    label: 'Location',
    value: 'India · Remote worldwide',
    href: null,
    icon: (
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
    ),
  },
];

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <div className="section-head">
        <span className="eyebrow">05 — Say hello</span>
        <SplitText as="h2" className="section-title" text="Get in touch" splitType="chars" stagger={0.03} />
        <p className="lead">
          Have a product to design or a brand to build? I&rsquo;m one message away.
        </p>
      </div>

      <div className="contact-grid">
        {ITEMS.map((item, i) => {
          const inner = (
            <div className="contact-card">
              <span className="contact-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  {item.icon}
                </svg>
              </span>
              <div>
                <span className="contact-label">{item.label}</span>
                <span className="contact-value">{item.value}</span>
              </div>
            </div>
          );
          return (
            <AnimatedContent key={item.label} delay={i * 0.1} distance={40} scale={0.92}>
              <Magnet strength={0.2} radius={130}>
                {item.href ? (
                  <a href={item.href} className="contact-link">
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Magnet>
            </AnimatedContent>
          );
        })}
      </div>
    </section>
  );
};

export default Contact;
