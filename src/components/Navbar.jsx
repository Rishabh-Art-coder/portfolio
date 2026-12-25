import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme, activeSection }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEsc = (event) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="site-header" id="site-header">
        <div
          className="scroll-progress"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
          aria-hidden="true"
        />
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Rishabh Malviya Home">
            <span className="brand-mark">RM</span>
            <span className="brand-text">
              Rishabh<span className="accent-dot">.</span>dev
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link${isActive ? ' active' : ''}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-primary btn-sm header-print-btn"
            >
              <Download aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
            >
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <>
          <div
            className="mobile-drawer"
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            style={{ transform: 'translateX(0)' }}
          >
            <div className="mobile-drawer-header">
              <span className="brand-text">Navigation</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <nav className="mobile-nav" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setDrawerOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-drawer-footer">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn btn-primary btn-block"
                onClick={() => setDrawerOpen(false)}
              >
                <Download aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn btn-outline btn-block"
                onClick={() => setDrawerOpen(false)}
              >
                Email Rishabh
              </a>
            </div>
          </div>
          <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} />
        </>
      )}
    </>
  );
}
