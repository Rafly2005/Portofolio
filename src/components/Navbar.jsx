import { useEffect } from 'react';
import { Menu, X, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Navbar({ activeSection, mobileOpen, onToggleMobile, onCloseMobile, theme, onToggleTheme }) {
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 820) {
        onCloseMobile();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen, onCloseMobile]);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-link" aria-label={`${PROFILE.brand} — Kembali ke atas`}>
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L20 7.5L16.5 21H7.5L4 7.5L12 2Z"
                  fill="var(--accent-cobalt-glow)"
                  stroke="var(--accent-ice)"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <path d="M12 2V21M4 7.5H20" stroke="var(--accent-cobalt)" strokeWidth="1.2" strokeOpacity="0.65" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">{PROFILE.brand}</span>
              <span className="brand-tag">RAFLY // PORTFOLIO</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  aria-current={isActive ? 'true' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Tema ${theme === 'dark' ? 'gelap aktif, beralih ke terang' : 'terang aktif, beralih ke gelap'}`}
              aria-pressed={theme === 'light'}
              title={`Tema ${theme === 'dark' ? 'gelap' : 'terang'} aktif`}
            >
              {theme === 'dark' ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
            </button>
            <a href="#kontak" className="btn btn-secondary header-cta">
              Hubungi
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="mobile-toggle"
              onClick={onToggleMobile}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onCloseMobile();
            }
          }}
        >
          <nav className="mobile-drawer-panel" aria-label="Navigasi mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={onCloseMobile}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
