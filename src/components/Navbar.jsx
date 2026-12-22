import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ThemeToggle } from './ThemeToggle';
import { EXPRESSIVE_EASE, SPRING_SNAPPY } from '../utils/motion';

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
function isRouteActive(route, pathname) {
  if (route === '/') return pathname === '/';
  return pathname === route || pathname.startsWith(route + '/');
}

export function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location                    = useLocation();
  const prefersReduced              = useReducedMotion();
  const lenis                       = useLenis();

  /* scroll-based frosted elevation */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* close drawer on route change */
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  /* pause background Lenis scrolling while mobile drawer is open */
  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => lenis.start();
  }, [mobileOpen, lenis]);

  /* close drawer on Escape */
  useEffect(() => {
    if (!mobileOpen) return;
    const handler = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [mobileOpen]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* Logo → always navigates to Home */}
        <motion.div
          whileHover={prefersReduced ? undefined : { scale: 1.03 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={SPRING_SNAPPY}
        >
          <Link to="/" className="navbar__logo" aria-label="Semmozhiselvan Muthuraman — Home">
            SEMMOZHISELVAN<span className="navbar__logo-dot">.</span>
          </Link>
        </motion.div>

        {/* Desktop nav with gliding active indicator */}
        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.route, location.pathname);
              return (
                <li key={item.route}>
                  <Link
                    to={item.route}
                    className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="navbar__link-indicator"
                        transition={SPRING_SNAPPY}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          <ThemeToggle />
          <motion.a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm navbar__resume-desktop"
            whileHover={prefersReduced ? undefined : { y: -1.5, scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </motion.a>
          <motion.button
            type="button"
            className="navbar__menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((p) => !p)}
            whileTap={prefersReduced ? undefined : { scale: 0.92 }}
            transition={SPRING_SNAPPY}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            className="mobile-menu"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: EXPRESSIVE_EASE }}
          >
            <nav aria-label="Mobile navigation">
              <ul className="mobile-menu__list">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isRouteActive(item.route, location.pathname);
                  return (
                    <motion.li
                      key={item.route}
                      initial={prefersReduced ? undefined : { opacity: 0, x: -16 }}
                      animate={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                      transition={{ duration: 0.26, delay: idx * 0.035, ease: EXPRESSIVE_EASE }}
                    >
                      <Link
                        to={item.route}
                        className={`mobile-menu__link ${active ? 'mobile-menu__link--active' : ''}`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.22, ease: EXPRESSIVE_EASE }}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
