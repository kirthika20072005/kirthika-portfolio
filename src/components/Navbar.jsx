import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const navItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
];

const DESKTOP_QUERY = '(min-width: 861px)';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);

      const probe = window.innerHeight * 0.35;
      let current = '#home';
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= probe) {
          current = `#${section.id}`;
        }
      });

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && sections.length > 0) {
        current = `#${sections[sections.length - 1].id}`;
      }
      setActiveHref(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handlePointerDown = (event) => {
      if (panelRef.current?.contains(event.target)) return;
      if (toggleRef.current?.contains(event.target)) return;
      setMenuOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);
    setActiveHref(href);

    const target = document.querySelector(href);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navOffset = window.innerWidth <= 600 ? 80 : 92;
    const top =
      href === '#home'
        ? 0
        : Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);

    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-wrap">
        <div className="nav-shell glass">
          <a
            href="#home"
            className="nav-logo"
            aria-label="Kirthika, back to top"
            onClick={(event) => handleNavClick(event, '#home')}
          >
            <span className="nav-logo-mark" aria-hidden="true">
              K
            </span>
            <span className="nav-logo-text">
              Kirthika<span className="nav-logo-dot">.</span>
            </span>
          </a>

          <nav className="nav-primary" aria-label="Primary">
            <ul className="nav-links">
              {navItems.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`nav-link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => handleNavClick(event, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" ref={panelRef} className="nav-panel glass" aria-label="Mobile">
            <ul className="nav-panel-list">
              {navItems.map((item, index) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`nav-panel-link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => handleNavClick(event, item.href)}
                    >
                      <span className="nav-panel-index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                      <i className="fa-solid fa-arrow-right nav-panel-arrow" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
