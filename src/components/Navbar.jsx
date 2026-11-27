import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { label: 'Home',           route: '/' },
  { label: 'About',          route: '/about' },
  { label: 'Skills',         route: '/skills' },
  { label: 'Projects',       route: '/projects' },
  { label: 'Experience',     route: '/experience' },
  { label: 'Certifications', route: '/certifications' },
  { label: 'Contact',        route: '/contact' },
];

/** Returns true when the current pathname matches this nav item's route. */
function useIsActive(route, pathname) {
  if (route === '/') return pathname === '/';
  // also highlight for sub-routes, e.g. /projects/multi-tenant-saas → Projects
  return pathname === route || pathname.startsWith(route + '/');
}

export function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location                    = useLocation();

  /* scroll-based shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* close drawer on route change */
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  /* close drawer on Escape */
  useEffect(() => {
    if (!mobileOpen) return;
    const handler = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [mobileOpen]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">

        {/* Logo → always navigates to Home */}
        <Link to="/" className="navbar__logo" aria-label="Semmozhiselvan Muthuraman — Home">
          SEMMOZHISELVAN<span className="navbar__logo-dot">.</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => {
              const active = useIsActive(item.route, location.pathname);
              return (
                <li key={item.route}>
                  <Link
                    to={item.route}
                    className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          <ThemeToggle />
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm navbar__resume-desktop"
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>
          <button
            type="button"
            className="navbar__menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((p) => !p)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            className="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
          >
            <nav aria-label="Mobile navigation">
              <ul className="mobile-menu__list">
                {NAV_ITEMS.map((item) => {
                  const active = useIsActive(item.route, location.pathname);
                  return (
                    <li key={item.route}>
                      <Link
                        to={item.route}
                        className={`mobile-menu__link ${active ? 'mobile-menu__link--active' : ''}`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
