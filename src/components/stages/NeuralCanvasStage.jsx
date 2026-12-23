import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

const PARTICLE_COUNT = 42;

/**
 * Stage 3: Scroll-pinned neural particle constellation canvas with kinetic words
 * zooming through depth as the user scrolls.
 */
export function NeuralCanvasStage() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Three staggered kinetic words sweeping cleanly through scroll depth
  const w1Opacity = useTransform(scrollYProgress, [0, 0.14, 0.3, 0.4], [0.25, 1, 1, 0]);
  const w1Scale = useTransform(scrollYProgress, [0, 0.3, 0.4], [0.9, 1.02, 1.18]);
  const w1Y = useTransform(scrollYProgress, [0, 0.4], [26, -34]);

  const w2Opacity = useTransform(scrollYProgress, [0.3, 0.45, 0.62, 0.72], [0, 1, 1, 0]);
  const w2Scale = useTransform(scrollYProgress, [0.3, 0.6, 0.72], [0.88, 1.02, 1.18]);
  const w2Y = useTransform(scrollYProgress, [0.3, 0.72], [32, -32]);

  const w3Opacity = useTransform(scrollYProgress, [0.64, 0.78, 0.96, 1], [0, 1, 1, 0.85]);
  const w3Scale = useTransform(scrollYProgress, [0.64, 0.92, 1], [0.88, 1.02, 1.08]);
  const w3Y = useTransform(scrollYProgress, [0.64, 1], [32, -10]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = stageRef.current;
    if (!canvas || !section || prefersReduced || paused) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = false;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00055,
      vy: (Math.random() - 0.5) * 0.00055,
      r: 1.4 + Math.random() * 2.1,
    }));

    const isLightScheme = () => {
      const meta = document.querySelector('meta[name="color-scheme"]')?.content;
      if (meta === 'light') return true;
      if (meta === 'dark') return false;
      return !window.matchMedia('(prefers-color-scheme: dark)').matches;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const draw = () => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);

      const light = isLightScheme();
      const nodeColor = light ? 'rgba(196, 108, 30, 0.72)' : 'rgba(240, 188, 77, 0.85)';
      const lineRGB = light ? '184, 118, 22' : '226, 152, 54';
      const maxDist = Math.min(155, Math.max(105, width * 0.13));
      const maxDistSq = maxDist * maxDist;
      const pointerDistSq = 170 * 170;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;

        const px = p.x * width;
        const py = p.y * height;

        // Gentle pointer attraction
        const dxm = pointer.x - px;
        const dym = pointer.y - py;
        const distMSq = dxm * dxm + dym * dym;
        if (distMSq > 1 && distMSq < pointerDistSq) {
          const distM = Math.sqrt(distMSq);
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - distM / 170) * 0.48})`;
          ctx.lineWidth = 1;
          ctx.moveTo(px, py);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.fillStyle = nodeColor;
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const qx = q.x * width;
          const qy = q.y * height;
          const dx = px - qx;
          const dy = py - qy;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            const d = Math.sqrt(dSq);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - d / maxDist) * 0.24})`;
            ctx.lineWidth = 0.85;
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(draw);
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [prefersReduced, paused]);

  if (prefersReduced) {
    return (
      <section className="neural-stage neural-stage--reduced section" aria-label="Engineering mindset">
        <div className="container neural-stage__reduced-inner">
          <span className="section-eyebrow" style={{ justifyContent: 'center' }}>
            Engineering Philosophy
          </span>
          <h2 className="neural-static-words">
            Build. <span className="headline-word-inner--gradient">Automate.</span> Scale.
          </h2>
          <p className="section-subtitle" style={{ marginInline: 'auto' }}>
            Combining modern full-stack engineering with intelligent AI automation for measurable business impact.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section ref={stageRef} className="neural-stage" aria-label="Engineering philosophy">
      <div className="neural-stage__sticky">
        <canvas ref={canvasRef} className="neural-canvas" aria-hidden="true" />
        <div className="neural-stage__vignette" aria-hidden="true" />

        <div className="neural-words-wrap container">
          <motion.div className="neural-word-slide" style={{ opacity: w1Opacity, scale: w1Scale, y: w1Y }}>
            <span className="neural-kicker">01 &middot; FULL STACK</span>
            <h2 className="neural-big-word">Build.</h2>
            <p className="neural-word-sub">Responsive frontends, clean REST APIs, and resilient database schemas.</p>
          </motion.div>

          <motion.div className="neural-word-slide" style={{ opacity: w2Opacity, scale: w2Scale, y: w2Y }}>
            <span className="neural-kicker">02 &middot; INTELLIGENT SYSTEMS</span>
            <h2 className="neural-big-word neural-big-word--gradient">Automate.</h2>
            <p className="neural-word-sub">AI voice agents, conversational assistants, and WhatsApp &amp; Email workflows.</p>
          </motion.div>

          <motion.div className="neural-word-slide" style={{ opacity: w3Opacity, scale: w3Scale, y: w3Y }}>
            <span className="neural-kicker">03 &middot; PRODUCTION SAAS</span>
            <h2 className="neural-big-word">Scale.</h2>
            <p className="neural-word-sub">Multi-tenant architecture, JWT security, and role-based access control.</p>
          </motion.div>
        </div>

        <button
          type="button"
          className="neural-pause-btn"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play background particle animation' : 'Pause background particle animation'}
          title={paused ? 'Play' : 'Pause'}
        >
          {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
