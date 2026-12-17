import React from 'react';
import { aboutHighlights, aboutStats, developerInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

function About() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section-block about-section" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <i className="bi bi-person-badge" aria-hidden="true" />
            <span>About Me</span>
          </span>
          <h2 className="section-title">
            Engineering Scalable <span className="gradient-text">Full Stack &amp; Cloud</span>{' '}
            Systems
          </h2>
          <p className="section-subtitle">
            Combining MERN Stack agility, Java Spring Boot reliability, and AWS cloud-native
            architecture.
          </p>
        </div>

        <div className="row g-4 align-items-stretch mb-4">
          <div className="col-lg-7">
            <div className="glass-card about-summary-card h-100">
              <div className="summary-header">
                <div className="summary-badge">
                  <i className="bi bi-terminal-fill" aria-hidden="true" />
                  <span>Professional Summary</span>
                </div>
                <span className="experience-pill font-mono">
                  {developerInfo.experienceSummary} Experience
                </span>
              </div>

              {developerInfo.summaryParagraphs.map((para, idx) => (
                <p key={idx} className="summary-text">
                  {para}
                </p>
              ))}

              <div className="about-core-tags">
                {[
                  'Full Stack Development',
                  'MERN Stack Architecture',
                  'Java Spring Boot',
                  'AWS Cloud Infrastructure',
                  'REST API Development',
                  'Microservices',
                  'Database Optimization',
                  'CI/CD & Agile Development',
                ].map((tag) => (
                  <span key={tag} className="core-tag">
                    <i className="bi bi-check2" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="row g-3 h-100">
              {aboutStats.map((stat) => (
                <div className="col-sm-6" key={stat.label}>
                  <div className="glass-card stat-card h-100">
                    <div className="stat-icon-wrap">
                      <i className={`bi ${stat.icon}`} aria-hidden="true" />
                    </div>
                    <div className="stat-value gradient-text">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="row g-3">
          {aboutHighlights.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.title}>
              <div className="glass-card highlight-card h-100">
                <div className="highlight-icon">
                  <i className={`bi ${item.icon}`} aria-hidden="true" />
                </div>
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-desc mb-0">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
