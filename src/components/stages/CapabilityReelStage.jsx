import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Database,
  Layers,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { AnimatedHeadline } from '../MotionPrimitives';
import { EXPRESSIVE_EASE, SPRING_SNAPPY, VIEWPORT_ONCE } from '../../utils/motion';

const CAPABILITIES = [
  {
    id: '01',
    title: 'Frontend Engineering',
    kicker: 'INTERFACES',
    description: 'Fast, responsive React & Next.js interfaces with smooth motion, clean state architecture, and accessible UI.',
    tags: ['React.js', 'Next.js', 'TypeScript', 'Tailwind'],
    Icon: Layout,
  },
  {
    id: '02',
    title: 'Backend & APIs',
    kicker: 'ARCHITECTURE',
    description: 'Structured REST APIs, JWT authentication, and granular role-based permissions built for production reliability.',
    tags: ['Node.js', 'Spring Boot', 'Laravel', 'JWT / RBAC'],
    Icon: Server,
  },
  {
    id: '03',
    title: 'Multi-Tenant SaaS',
    kicker: 'PLATFORMS',
    description: 'Centralized platforms supporting multiple industries, branches, custom dashboards, and isolated tenant data.',
    tags: ['SuperAdmin', 'Tenant Isolation', 'Workflows', 'Billing'],
    Icon: Layers,
  },
  {
    id: '04',
    title: 'AI & Automation',
    kicker: 'INTELLIGENCE',
    description: 'Conversational chatbots, outbound AI voice agents, and automated WhatsApp & Email dispatch pipelines.',
    tags: ['AI Chatbots', 'Voice Agents', 'WhatsApp API', 'Async Jobs'],
    Icon: Bot,
  },
  {
    id: '05',
    title: 'Data & Storage',
    kicker: 'DATABASES',
    description: 'Normalized relational schemas, document data modeling, indexing, and fast date-wise reporting queries.',
    tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
    Icon: Database,
  },
  {
    id: '06',
    title: 'Tools & Delivery',
    kicker: 'WORKFLOWS',
    description: 'Version control, containerized environments, API testing, and automated GitHub Pages / CI deployment.',
    tags: ['Git & GitHub', 'Docker', 'Jenkins', 'Postman'],
    Icon: Wrench,
  },
];

function ReelOrbitalCard({ item, index, total, progress }) {
  const angleStep = 360 / total;
  const baseAngle = index * angleStep;

  // Map scroll progress [0..1] to this card's angle offset relative to the front (0 deg)
  const deltaDeg = useTransform(progress, (p) => {
    const raw = (baseAngle - p * 300) % 360;
    const normalized = raw > 180 ? raw - 360 : raw < -180 ? raw + 360 : raw;
    return normalized;
  });

  const opacity = useTransform(deltaDeg, (d) => {
    const abs = Math.abs(d);
    if (abs <= 38) return 1;
    if (abs < 88) return 1 - ((abs - 38) / 50) * 0.56;
    if (abs < 112) return 0.44 * (1 - (abs - 88) / 24);
    return 0;
  });

  const scale = useTransform(deltaDeg, (d) => {
    const abs = Math.abs(d);
    return Math.max(0.84, 1 - (abs / 180) * 0.16);
  });

  const Icon = item.Icon;

  return (
    <div
      className="reel-card-slot"
      style={{
        transform: `rotateY(${baseAngle}deg) translateZ(var(--reel-radius))`,
      }}
    >
      <motion.article
        className="reel-card"
        style={{
          opacity,
          scale,
        }}
      >
        <div className="reel-card__top">
          <span className="reel-card__kicker">{item.kicker}</span>
          <span className="reel-card__num">{item.id}</span>
        </div>

        <div className="reel-card__icon" aria-hidden="true">
          <Icon size={24} />
        </div>

        <h3 className="reel-card__title">{item.title}</h3>
        <p className="reel-card__desc">{item.description}</p>

        <div className="reel-card__tags">
          {item.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </motion.article>
    </div>
  );
}

/**
 * Stage 2: Scroll-driven 3D rotating capability ring (desktop) with a clean responsive
 * card grid on small screens or when reduced motion is preferred.
 */
export function CapabilityReelStage() {
  const stageRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 820px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0005,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const nextIdx = Math.min(
      CAPABILITIES.length - 1,
      Math.max(0, Math.round(latest * (CAPABILITIES.length - 1)))
    );
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const ringRotateY = useTransform(smoothProgress, [0, 1], [0, -300]);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [1 / CAPABILITIES.length, 1]);

  if (!isDesktop || prefersReduced) {
    return (
      <section className="stage-fallback section" aria-labelledby="reel-stage-heading">
        <div className="container">
          <div className="stage-heading-row">
            <div>
              <span className="section-eyebrow">What I Build</span>
              <AnimatedHeadline
                id="reel-stage-heading"
                text="Core Capabilities"
                as="h2"
                className="section-title"
                style={{ marginTop: '0.5rem' }}
              />
            </div>
            <Link to="/skills" className="btn btn--outline btn--sm">
              Full Tech Stack <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="reel-grid-fallback">
            {CAPABILITIES.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <motion.article
                  key={item.id}
                  className="reel-card reel-card--static"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EXPRESSIVE_EASE }}
                >
                  <div className="reel-card__top">
                    <span className="reel-card__kicker">{item.kicker}</span>
                    <span className="reel-card__num">{item.id}</span>
                  </div>
                  <div className="reel-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3 className="reel-card__title">{item.title}</h3>
                  <p className="reel-card__desc">{item.description}</p>
                  <div className="reel-card__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={stageRef}
      className="reel-stage"
      aria-labelledby="reel-stage-heading"
    >
      <div className="reel-stage__sticky">
        <div className="reel-stage__glow" aria-hidden="true" />

        <div className="container reel-stage__header">
          <div>
            <span className="section-eyebrow">What I Build · Scroll to Orbit</span>
            <h2 id="reel-stage-heading" className="section-title" style={{ marginTop: '0.45rem' }}>
              Core <span className="headline-word-inner--gradient">Capabilities</span>
            </h2>
          </div>

          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_SNAPPY}
          >
            <Link to="/skills" className="btn btn--outline btn--sm">
              Explore Skills <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <div className="reel-viewport">
          <div className="reel-ring-center">
            <motion.div className="reel-ring" style={{ rotateY: ringRotateY }}>
              {CAPABILITIES.map((item, idx) => (
                <ReelOrbitalCard
                  key={item.id}
                  item={item}
                  index={idx}
                  total={CAPABILITIES.length}
                  progress={smoothProgress}
                />
              ))}
            </motion.div>
          </div>
        </div>

        <div className="reel-stage__footer container">
          <span className="reel-stage__hint">
            {String(activeIndex + 1).padStart(2, '0')} / {String(CAPABILITIES.length).padStart(2, '0')} — {CAPABILITIES[activeIndex].title}
          </span>
          <div className="reel-progress-track" aria-hidden="true">
            <motion.span className="reel-progress-fill" style={{ scaleX: progressBarScaleX }} />
          </div>
        </div>
      </div>
    </section>
  );
}
