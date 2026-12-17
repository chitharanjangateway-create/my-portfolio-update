import React, { useState } from 'react';
import { skillCategories } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Skills.css';

function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sectionRef, isVisible] = useScrollReveal();

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="section-block skills-section" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <i className="bi bi-cpu" aria-hidden="true" />
            <span>Technical Skills</span>
          </span>
          <h2 className="section-title">
            Core <span className="gradient-text">Engineering Stack</span> &amp; Capabilities
          </h2>
          <p className="section-subtitle">
            Technologies and engineering practices used across full-stack web applications, backend
            microservices, databases, and AWS cloud infrastructure.
          </p>
        </div>

        <div className="skills-filter-bar mb-4" role="tablist" aria-label="Skill Categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`skill-filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`skill-filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <i className={`bi ${cat.icon}`} aria-hidden="true" />
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        <div className="row g-4">
          {visibleCategories.map((category) => (
            <div className="col-md-6 col-xl-4" key={category.id}>
              <article className="glass-card skill-category-card h-100">
                <div className="skill-card-head">
                  <div className="skill-cat-icon">
                    <i className={`bi ${category.icon}`} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="skill-cat-title">{category.title}</h3>
                    <p className="skill-cat-sub mb-0">{category.subtitle}</p>
                  </div>
                </div>

                <div className="skill-items-list">
                  {category.skills.map((skill, idx) => (
                    <div className="skill-item-row" key={`${category.id}-${skill.name}`}>
                      <div className="skill-item-top">
                        <div className="skill-item-name">
                          <i className={`bi ${skill.icon}`} aria-hidden="true" />
                          <span>{skill.name}</span>
                        </div>
                        <span className="skill-item-tag font-mono">{skill.tag}</span>
                      </div>
                      <div
                        className="skill-indicator-track"
                        aria-hidden="true"
                      >
                        <div
                          className="skill-indicator-bar"
                          style={{ animationDelay: `${idx * 0.14}s` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
