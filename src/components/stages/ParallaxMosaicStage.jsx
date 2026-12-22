import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Award,
  Bot,
  Briefcase,
  Code2,
  GraduationCap,
  Layers,
  MapPin,
  MessageSquare,
  Trophy,
} from 'lucide-react';
import { AnimatedHeadline, TiltCard } from '../MotionPrimitives';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { EXPRESSIVE_EASE, VIEWPORT_ONCE } from '../../utils/motion';

const MOSAIC_TILES = [
  {
    id: 'projects',
    eyebrow: 'SHIPPED',
    value: `${PROJECTS.length}+`,
    label: 'Full-Stack, SaaS & AI Projects',
    Icon: Code2,
    depth: -32,
    accent: true,
    span: 'wide',
  },
  {
    id: 'company',
    eyebrow: 'CURRENT ROLE',
    value: '360DegreeInfo',
    label: 'Full Stack Developer · Sep 2026 – Present',
    Icon: Briefcase,
    depth: 26,
  },
  {
    id: 'degree',
    eyebrow: 'EDUCATION',
    value: '8.2 CGPA',
    label: 'B.E. CSE · Thangavelu Engineering College (2025)',
    Icon: GraduationCap,
    depth: -18,
  },
  {
    id: 'cert',
    eyebrow: 'VERIFIED CERT',
    value: 'Spring Boot',
    label: 'Microservices · LinkedIn Learning',
    Icon: Award,
    depth: 36,
  },
  {
    id: 'ai-voice',
    eyebrow: 'AI SYSTEMS',
    value: 'Voice & Chat',
    label: 'OmniDimension AI Agents & E-Commerce Assistant',
    Icon: Bot,
    depth: -28,
  },
  {
    id: 'messaging',
    eyebrow: 'AUTOMATION',
    value: 'WhatsApp + Email',
    label: 'Async bulk dispatch, credits & invoice reporting',
    Icon: MessageSquare,
    depth: 22,
  },
  {
    id: 'saas',
    eyebrow: 'ARCHITECTURE',
    value: 'Multi-Tenant',
    label: 'SuperAdmin → Industry → Branch RBAC hierarchy',
    Icon: Layers,
    depth: -24,
  },
  {
    id: 'beyond',
    eyebrow: 'BEYOND CODING',
    value: 'Football',
    label: 'Teamwork, leadership & discipline on the pitch',
    Icon: Trophy,
    depth: 30,
    span: 'wide',
  },
  {
    id: 'location',
    eyebrow: 'BASED IN',
    value: 'Chennai',
    label: PROFILE.location,
    Icon: MapPin,
    depth: -16,
    span: 'wide',
  },
];

function MosaicTile({ tile, index, scrollYProgress }) {
  const prefersReduced = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], [tile.depth, -tile.depth]);
  const Icon = tile.Icon;

  return (
    <motion.div
      className={`mosaic-tile-wrap ${tile.span === 'wide' ? 'mosaic-tile-wrap--wide' : ''}`}
      style={prefersReduced ? undefined : { y }}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.48, delay: index * 0.04, ease: EXPRESSIVE_EASE }}
    >
      <TiltCard maxTilt={6} hoverScale={1.02} glareOpacity={0.14}>
        <article className={`mosaic-tile ${tile.accent ? 'mosaic-tile--accent' : ''}`}>
          <div className="mosaic-tile__head">
            <span className="mosaic-tile__eyebrow">{tile.eyebrow}</span>
            <span className="mosaic-tile__icon" aria-hidden="true">
              <Icon size={17} />
            </span>
          </div>
          <div className="mosaic-tile__value">{tile.value}</div>
          <p className="mosaic-tile__label">{tile.label}</p>
        </article>
      </TiltCard>
    </motion.div>
  );
}

/** Stage 5: Multi-depth parallax mosaic of milestones, credentials, and highlights. */
export function ParallaxMosaicStage() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      ref={sectionRef}
      className="mosaic-stage section section--alt"
      aria-labelledby="mosaic-stage-heading"
    >
      <div className="container">
        <div className="stage-heading-row">
          <div>
            <span className="section-eyebrow">Highlights &amp; Credentials</span>
            <AnimatedHeadline
              id="mosaic-stage-heading"
              text="Depth Across Stack & Experience."
              as="h2"
              className="section-title"
              style={{ marginTop: '0.5rem' }}
              gradientFromIndex={2}
            />
          </div>
          <Link to="/about" className="btn btn--outline btn--sm">
            My Full Story
          </Link>
        </div>

        <div className="mosaic-grid">
          {MOSAIC_TILES.map((tile, index) => (
            <MosaicTile
              key={tile.id}
              tile={tile}
              index={index}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
