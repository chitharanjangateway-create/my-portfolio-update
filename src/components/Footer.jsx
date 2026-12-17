import React, { useEffect, useState } from 'react';
import { developerInfo, navLinks } from '../data/portfolioData';
import './Footer.css';

function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="portfolio-footer">
      <div className="container">
        <div className="row gy-4 align-items-center pb-4 footer-top-row">
          <div className="col-lg-5">
            <div className="footer-brand">{developerInfo.displayName}</div>
            <p className="footer-title mb-2">{developerInfo.title}</p>
            <p className="footer-note mb-0">
              Built with React.js, Bootstrap 5, and custom dark-glass UI architecture.
            </p>
          </div>

          <div className="col-lg-4">
            <div className="footer-heading">Quick Navigation</div>
            <ul className="footer-nav-list mb-0">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 text-lg-end">
            <div className="footer-heading">Social &amp; Contact</div>
            <div className="footer-socials justify-content-lg-end">
              <a
                href={developerInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="footer-social-btn"
              >
                <i className="bi bi-github" aria-hidden="true" />
              </a>
              <a
                href={developerInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="footer-social-btn"
              >
                <i className="bi bi-linkedin" aria-hidden="true" />
              </a>
              <a
                href={developerInfo.emailHref}
                aria-label="Email"
                className="footer-social-btn"
              >
                <i className="bi bi-envelope-fill" aria-hidden="true" />
              </a>
              <a
                href={developerInfo.phoneHref}
                aria-label="Phone"
                className="footer-social-btn"
              >
                <i className="bi bi-telephone-fill" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-row d-flex flex-wrap align-items-center justify-content-between gap-3 pt-4">
          <p className="copyright-text mb-0">
            &copy; {currentYear} {developerInfo.displayName}. All rights reserved.
          </p>

          <button
            type="button"
            className="btn-glass btn-footer-top"
            onClick={scrollToTop}
          >
            <i className="bi bi-arrow-up" aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        className={`floating-back-to-top ${showBackToTop ? 'is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <i className="bi bi-arrow-up" aria-hidden="true" />
      </button>
    </footer>
  );
}

export default Footer;
