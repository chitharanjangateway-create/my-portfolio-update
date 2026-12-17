import React, { useEffect, useState } from 'react';
import { developerInfo, floatingBadges } from '../data/portfolioData';
import profilePhoto from '../assets/profile-photo.jpg';
import './Hero.css';

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = developerInfo.animatedRoles;
    const currentRole = roles[roleIndex];
    let timeoutId;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 75);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 1750);
    } else if (isDeleting && displayedText.length > 0) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 40);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-gradient-mesh" aria-hidden="true" />
      <div className="container position-relative">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7">
            <div className="availability-pill mb-4">
              <span className="availability-dot" aria-hidden="true" />
              <span>{developerInfo.availability}</span>
            </div>

            <p className="hero-greeting mb-2">Hello, I&apos;m</p>
            <h1 className="hero-name mb-2">{developerInfo.name}</h1>
            <h2 className="hero-primary-role gradient-text mb-3">
              {developerInfo.primaryRole}
            </h2>

            <div className="hero-role-rotator mb-3" aria-live="polite">
              <span className="rotator-prefix font-mono">&gt;_</span>
              <span className="rotator-text font-mono">{displayedText}</span>
              <span className="rotator-cursor" aria-hidden="true" />
            </div>

            <p className="hero-static-roles mb-3">{developerInfo.roleTags}</p>

            <p className="hero-description mb-4">{developerInfo.heroDescription}</p>

            <div className="hero-cta-group d-flex flex-wrap gap-3 mb-4">
              <button
                type="button"
                className="btn-gradient"
                onClick={() => scrollToSection('projects')}
              >
                <span>Explore My Work</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </button>

              <a
                href={developerInfo.resumePath}
                download="Chitharanjan_B_Resume.pdf"
                className="btn-glass"
              >
                <i className="bi bi-file-earmark-arrow-down" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                className="btn-glass"
                onClick={() => scrollToSection('contact')}
              >
                <i className="bi bi-chat-dots" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            <div className="hero-socials d-flex flex-wrap align-items-center gap-3">
              <span className="social-label">Connect:</span>
              <a
                href={developerInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-pill"
                aria-label="GitHub Profile"
              >
                <i className="bi bi-github" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={developerInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-pill"
                aria-label="LinkedIn Profile"
              >
                <i className="bi bi-linkedin" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="hero-visual-wrapper">
              <div className="hero-glow-ring" aria-hidden="true" />
              <div className="profile-frame glass-card">
                <img
                  src={profilePhoto}
                  alt="Chitharanjan B — Senior Full Stack Developer"
                  className="profile-placeholder-img"
                />
                <div className="profile-caption">
                  <div className="caption-title">{developerInfo.displayName}</div>
                  <div className="caption-sub">MERN Stack &bull; Spring Boot &bull; AWS</div>
                </div>
              </div>

              {floatingBadges.map((badge) => (
                <div
                  key={badge.label}
                  className={`floating-tech-badge glass-card ${badge.position}`}
                >
                  <i className={`bi ${badge.icon}`} aria-hidden="true" />
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
