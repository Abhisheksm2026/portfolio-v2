import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatedContent, SplitText } from '../../lib/reactbits';
import './WorkExperience.css';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    company: 'GoldenLegand Leasing & Finance (SOLUTIO Pvt Ltd)',
    period: 'Jan 2026 — Present',
    project: 'UI/UX Designer & Frontend Developer',
    description: 'Designing Fintech mobile apps and web apps end-to-end.',
  },
  {
    company: 'Mahindra & Mahindra (ITFMS Infotech)',
    period: 'Mar 2024 — Oct 2025',
    project: 'Mobile & Web Applications UI Design',
    description:
      'Designed mobile and web apps for Mahindra Farm Digital Centre — tractor enquiries, bookings, eKYC, service updates and dealer records. Built UI/UX for E-Parts Kosh, Dealer Employee App, M-Seva, 3S-Connect and M-Track, plus Power BI / Mobility dashboards. Produced wireframes, prototypes and high-fidelity responsive designs, backed by user research and usability testing across GPS support, QR scanning, OTP and geotracking flows.',
  },
  {
    company: 'TechYard — Consultant Project',
    period: 'Nov 2023 — Dec 2023',
    project: 'Website & Mobile Application Design',
    description:
      'End-to-end UI/UX redesign of the TechYard website — optimizing visual hierarchy and user flow through research, wireframing and prototyping to lift conversion and customer acquisition.',
  },
  {
    company: 'Abundant Life Foundation — NGO Project',
    period: 'Oct 2023 — Dec 2023',
    project: 'NGO Website Design',
    description:
      'Designed an intuitive, accessible and brand-aligned UI for the NGO website, collaborating with developers and stakeholders for a consistent, user-focused experience.',
  },
  {
    company: 'Being Social — Consultant Project',
    period: 'Jan 2023 — Jun 2023',
    project: 'Jyothy Labs ESG Sustainability Website',
    description:
      "Designed Jyothy Labs' sustainability webpage — an intuitive, visually consistent layout that raised engagement and highlighted the brand's environmental commitment.",
  },
  {
    company: 'Edfoal AI — Start-up',
    period: 'Jan 2022 — Dec 2022',
    project: 'FeedCode Mobile & Web Design',
    description:
      'Led UI design for the FeedCode mobile and web app, grounding a friendly, appealing interface in user research.',
  },
  {
    company: 'Ixiono Pte Ltd, Singapore — Start-up',
    period: 'Jun 2020 — Nov 2021',
    project: 'NFT Marketplace & Legal Service Application',
    description:
      'Built NFT web, mobile and service-provider apps in Figma + React.js. Developed Ethereum crypto tokens with Solidity, generated NFT variants via JSON, and shipped responsive legal-services interfaces with HTML5, CSS3, JavaScript and React.',
  },
];

const WorkExperience = () => {
  const lineRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 60%',
            end: 'bottom 75%',
            scrub: true,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work-experience" className="section work">
      <div className="section-head">
        <span className="eyebrow">02 — Journey</span>
        <SplitText as="h2" className="section-title" text="Work experience" splitType="words" stagger={0.06} />
      </div>

      <div className="timeline" ref={wrapRef}>
        <span className="timeline-track" />
        <span className="timeline-progress" ref={lineRef} />

        {EXPERIENCES.map((exp, i) => (
          <div className={`timeline-row ${i % 2 === 0 ? 'left' : 'right'}`} key={i}>
            <span className="timeline-node">
              <span className="timeline-index">{String(i + 1).padStart(2, '0')}</span>
            </span>
            <AnimatedContent
              className="exp-card-wrap"
              direction="horizontal"
              reverse={i % 2 !== 0}
              distance={70}
              amount={0.3}
            >
              <article className="exp-card">
                <span className="exp-period">{exp.period}</span>
                <h3 className="exp-company">{exp.company}</h3>
                <h4 className="exp-project">{exp.project}</h4>
                <p className="exp-desc">{exp.description}</p>
              </article>
            </AnimatedContent>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkExperience;
