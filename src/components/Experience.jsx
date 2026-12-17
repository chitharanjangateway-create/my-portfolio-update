import React from 'react';
import { experiences } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Experience.css';

function Experience() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="experience" className="section-block experience-section" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <i className="bi bi-briefcase" aria-hidden="true" />
            <span>Professional Experience</span>
          </span>
          <h2 className="section-title">
            Career <span className="gradient-text">Timeline</span> &amp; Impact
          </h2>
          <p className="section-subtitle">
            Nearly 3 years of progressive engineering experience across MERN Stack, AWS cloud
            architecture, and Java Spring Boot backend systems.
          </p>
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-rail" aria-hidden="true" />

          {experiences.map((exp, index) => (
            <article className="timeline-item" key={exp.id}>
              <div className="timeline-node" aria-hidden="true">
                <span className="timeline-node-inner" />
              </div>

              <div className="glass-card timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                      <span className="timeline-period font-mono">
                        <i className="bi bi-calendar3" aria-hidden="true" />
                        <span>{exp.period}</span>
                      </span>
                      <span
                        className={`timeline-status ${
                          index === 0 ? 'status-current' : 'status-past'
                        }`}
                      >
                        {exp.status}
                      </span>
                    </div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <div className="timeline-company">
                      <i className="bi bi-building" aria-hidden="true" />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                </div>

                <div className="timeline-highlights">
                  {exp.highlights.map((chip) => (
                    <span className="impact-chip" key={chip}>
                      <i className="bi bi-lightning-charge-fill" aria-hidden="true" />
                      {chip}
                    </span>
                  ))}
                </div>

                <ul className="timeline-list mb-0">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx}>
                      <i className="bi bi-check-circle-fill" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
