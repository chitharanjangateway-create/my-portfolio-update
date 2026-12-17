import React from 'react';
import { educationList } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Education.css';

function Education() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section-block education-section" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <i className="bi bi-mortarboard" aria-hidden="true" />
            <span>Education</span>
          </span>
          <h2 className="section-title">
            Academic <span className="gradient-text">Foundation</span>
          </h2>
          <p className="section-subtitle">
            Formal engineering and higher secondary academic background.
          </p>
        </div>

        <div className="row g-4">
          {educationList.map((edu) => (
            <div className="col-md-6" key={edu.id}>
              <article className="glass-card education-card h-100">
                <div className="education-icon-wrap">
                  <i className={`bi ${edu.icon}`} aria-hidden="true" />
                </div>
                <div className="education-body">
                  <span className="education-level font-mono">{edu.level}</span>
                  <h3 className="education-degree">{edu.degree}</h3>
                  <p className="education-institution mb-0">
                    <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                    <span>{edu.institution}</span>
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
