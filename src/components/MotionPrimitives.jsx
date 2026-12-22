import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { EXPRESSIVE_EASE, SPRING_TILT } from '../utils/motion';

/**
 * Word-by-word masked kinetic headline reveal.
 * Preserves semantic heading tag while respecting reduced-motion preferences.
 */
export function AnimatedHeadline({
  text,
  as = 'h2',
  id,
  className = '',
  style,
  immediate = false,
  delay = 0.08,
  stagger = 0.045,
  gradientFromIndex = null,
}) {
  const prefersReduced = useReducedMotion();
  const MotionTag = motion[as] || motion.h2;
  const words = text.split(/\s+/);

  if (prefersReduced) {
    const Tag = as;
    if (gradientFromIndex !== null && gradientFromIndex >= 0 && gradientFromIndex < words.length) {
      return (
        <Tag id={id} className={className} style={style}>
          {words.slice(0, gradientFromIndex).join(' ')}{' '}
          <span className="headline-word-inner--gradient">
            {words.slice(gradientFromIndex).join(' ')}
          </span>
        </Tag>
      );
    }
    return (
      <Tag id={id} className={className} style={style}>
        {text}
      </Tag>
    );
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { y: '115%', opacity: 0, rotateX: 18 },
    visible: {
      y: '0%',
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.55,
        ease: EXPRESSIVE_EASE,
      },
    },
  };

  return (
    <MotionTag
      id={id}
      className={className}
      style={style}
      aria-label={text}
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 0.3 } })}
    >
      {words.map((word, index) => {
        const useGradient = gradientFromIndex !== null && index >= gradientFromIndex;
        return (
          <span key={`${word}-${index}`} className="headline-word-clip" aria-hidden="true">
            <motion.span
              className={`headline-word-inner ${useGradient ? 'headline-word-inner--gradient' : ''}`}
              variants={wordVariants}
            >
              {word}
              {index < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}

/**
 * Interactive 3D tilt container with cursor-tracking glare.
 * Automatically disables pointer tilt on touch devices and when reduced motion is preferred.
 */
export function TiltCard({
  children,
  className = '',
  style,
  maxTilt = 9,
  hoverScale = 1.015,
  glareOpacity = 0.14,
}) {
  const prefersReduced = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, SPRING_TILT);
  const rotateY = useSpring(rotateYRaw, SPRING_TILT);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 214, 150, ${glareOpacity}), transparent 58%)`;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanTilt(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const enabled = canTilt && !prefersReduced;

  const handleMouseMove = (event) => {
    if (!enabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateXRaw.set((0.5 - py) * maxTilt * 2);
    rotateYRaw.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    if (!enabled) return;
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <div className="tilt-card-wrap">
      <motion.div
        className={`tilt-card ${className}`.trim()}
        style={{
          ...style,
          ...(enabled ? { rotateX, rotateY } : {}),
        }}
        whileHover={enabled ? { scale: hoverScale } : undefined}
        transition={{ duration: 0.2 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
        {enabled && (
          <motion.div
            className="tilt-card__glare"
            style={{ background: glareBackground }}
            aria-hidden="true"
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Top scroll progress indicator.
 * Uses native CSS scroll-timeline where supported and falls back to passive JS scroll tracking.
 */
export function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const supportsNative = window.CSS?.supports?.('animation-timeline', 'scroll()');
    if (reduced || supportsNative) return;

    const updateProgress = () => {
      if (!barRef.current) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      barRef.current.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}
