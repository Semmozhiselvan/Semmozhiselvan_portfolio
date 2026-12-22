import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ReactLenis, useLenis } from 'lenis/react';
import { Navbar }         from './components/Navbar';
import { TechMarquee }    from './components/TechMarquee';
import { Footer }         from './components/Footer';
import { ScrollToTop }    from './components/ScrollToTop';
import { ScrollProgress } from './components/MotionPrimitives';
import { PageTransition } from './components/PageTransition';
import { Home }           from './pages/Home';
import { About }          from './pages/About';
import { Skills }         from './pages/Skills';
import { Projects }       from './pages/Projects';
import { Experience }     from './pages/Experience';
import { Certifications } from './pages/Certifications';
import { Contact }        from './pages/Contact';
import { NotFound }       from './pages/NotFound';

const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));

/** Resets scroll to top on every route change (hash changes excluded). */
function ScrollReset() {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, lenis]);
  return null;
}

const LENIS_OPTIONS = {
  lerp: 0.085,
  duration: 1.15,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.1,
  respectReducedMotion: true,
  stopInertiaOnNavigate: true,
};

export default function App() {
  const location = useLocation();

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <MotionConfig reducedMotion="user">
        <ScrollProgress />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />
        <TechMarquee />

        <main id="main-content">
          <Suspense
            fallback={
              <div
                className="container"
                style={{ paddingBlock: '5rem', color: 'var(--text-secondary)' }}
              >
                Loading…
              </div>
            }
          >
            <PageTransition>
              <Routes location={location}>
                <Route path="/"               element={<Home />} />
                <Route path="/about"          element={<About />} />
                <Route path="/skills"         element={<Skills />} />
                <Route path="/projects"       element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
                <Route path="/experience"     element={<Experience />} />
                <Route path="/certifications" element={<Certifications />} />
                <Route path="/contact"        element={<Contact />} />
                <Route path="*"               element={<NotFound />} />
              </Routes>
            </PageTransition>
          </Suspense>
        </main>

        <Footer />
        <ScrollToTop />
        <ScrollReset />
      </MotionConfig>
    </ReactLenis>
  );
}
