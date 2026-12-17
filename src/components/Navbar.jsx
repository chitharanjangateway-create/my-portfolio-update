import React, { useEffect, useState } from 'react';
import { developerInfo, navLinks } from '../data/portfolioData';
import './Navbar.css';

function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 130;
      for (let i = navLinks.length - 1; i >= 0; i -= 1) {
        const sectionEl = document.getElementById(navLinks[i].id);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`portfolio-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar navbar-expand-lg" aria-label="Primary Navigation">
        <div className="container">
          <a
            className="navbar-brand brand-logo"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
          >
            <span className="brand-dot" aria-hidden="true" />
            <span>{developerInfo.logo}</span>
          </a>

          <div className="d-flex align-items-center gap-2 d-lg-none">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} />
            </button>
            <button
              className="navbar-toggler custom-toggler"
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-controls="portfolioNavMenu"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`} />
            </button>
          </div>

          <div
            className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}
            id="portfolioNavMenu"
          >
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 nav-links-list">
              {navLinks.map((item) => (
                <li className="nav-item" key={item.id}>
                  <a
                    className={`nav-link custom-nav-link ${
                      activeSection === item.id ? 'active' : ''
                    }`}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions d-flex align-items-center gap-2">
              <button
                type="button"
                className="theme-toggle-btn d-none d-lg-inline-flex"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} />
              </button>

              <a
                href={developerInfo.resumePath}
                download="Chitharanjan_B_Resume.pdf"
                className="btn-gradient btn-nav-resume"
              >
                <i className="bi bi-download" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
