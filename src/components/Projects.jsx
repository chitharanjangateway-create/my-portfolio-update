import React from 'react';
import { developerInfo, projects } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Projects.css';

function Projects() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="projects" className="section-block projects-section" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <i className="bi bi-folder2-open" aria-hidden="true" />
            <span>Featured Projects</span>
          </span>
          <h2 className="section-title">
            Selected <span className="gradient-text">Engineering Work</span>
          </h2>
          <p className="section-subtitle">
            Full-stack implementation showcase alongside reserved slots for upcoming project case
            studies.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-lg-4 col-md-6" key={project.id}>
              <article
                className={`glass-card project-card h-100 ${
                  project.isPlaceholder ? 'project-card-placeholder' : ''
                }`}
              >
                <div className="project-card-top">
                  <div className="project-icon-box">
                    <i
                      className={`bi ${
                        project.isPlaceholder ? 'bi-hourglass-split' : 'bi-rocket-takeoff-fill'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className={`project-badge font-mono ${
                      project.isPlaceholder ? 'badge-placeholder' : 'badge-featured'
                    }`}
                  >
                    {project.badge}
                  </span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tech-list">
                  {project.technologies.map((tech) => (
                    <span className="project-tech-badge font-mono" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-features-wrap">
                  <div className="features-label">
                    {project.isPlaceholder ? 'Reserved Scope' : 'Key Features'}
                  </div>
                  <ul className="project-features-list mb-0">
                    {project.features.map((feat, idx) => (
                      <li key={idx}>
                        <i
                          className={`bi ${
                            project.isPlaceholder ? 'bi-dash-circle' : 'bi-check2-circle'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-card-footer">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gradient w-100"
                    >
                      <i className="bi bi-github" aria-hidden="true" />
                      <span>View on GitHub</span>
                      <i className="bi bi-box-arrow-up-right ms-auto" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href={developerInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass w-100 project-placeholder-btn"
                    >
                      <i className="bi bi-clock-history" aria-hidden="true" />
                      <span>Placeholder — Browse GitHub</span>
                    </a>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
