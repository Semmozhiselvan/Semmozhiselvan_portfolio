import { useState } from 'react';
import {
  AudioLines,
  Bot,
  Code2,
  Database,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Webhook,
  Workflow,
} from 'lucide-react';
import { BRAND_TECH_ICONS } from '../data/techBrandPaths';

const EXTRA_TECH_ITEMS = [
  { id: 'sql', label: 'SQL', Icon: Database, lightColor: '#2563EB', darkColor: '#60A5FA' },
  { id: 'vscode', label: 'VS Code', Icon: Code2, lightColor: '#007ACC', darkColor: '#38BDF8' },
  { id: 'rest-api', label: 'REST APIs', Icon: Webhook, lightColor: '#0D9488', darkColor: '#2DD4BF' },
  { id: 'rbac', label: 'RBAC', Icon: ShieldCheck, lightColor: '#7C3AED', darkColor: '#A78BFA' },
  { id: 'ai-api', label: 'AI APIs', Icon: Sparkles, lightColor: '#D97706', darkColor: '#FBBF24' },
  { id: 'ai-chatbots', label: 'AI Chatbots', Icon: Bot, lightColor: '#E63946', darkColor: '#F05460' },
  { id: 'ai-voice', label: 'AI Voice Agents', Icon: AudioLines, lightColor: '#EA580C', darkColor: '#FB923C' },
  { id: 'ai-automation', label: 'AI Automation', Icon: Workflow, lightColor: '#4F46E5', darkColor: '#818CF8' },
];

const MARQUEE_ITEMS = [...BRAND_TECH_ICONS, ...EXTRA_TECH_ITEMS];

function MarqueeChip({ item }) {
  return (
    <li
      className="tech-marquee__item"
      style={{
        '--brand-light': item.lightColor,
        '--brand-dark': item.darkColor,
      }}
    >
      <span className="tech-marquee__icon" aria-hidden="true">
        {item.path ? (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" focusable="false">
            <path d={item.path} />
          </svg>
        ) : (
          <item.Icon size={16} strokeWidth={2} />
        )}
      </span>
      <span className="tech-marquee__label">{item.label}</span>
    </li>
  );
}

/**
 * Full-width continuous skills & technology logo strip displayed directly below the Navbar
 * across every page. Uses a duplicated GPU-composited track with pause-on-hover and a
 * manual Pause/Play toggle for accessibility.
 */
export function TechMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      className={`tech-marquee ${isPaused ? 'tech-marquee--paused' : ''}`}
      aria-label="Skills and technologies ticker"
    >
      <div className="tech-marquee__viewport">
        <div className="tech-marquee__rail">
          <ul className="tech-marquee__group">
            {MARQUEE_ITEMS.map((item) => (
              <MarqueeChip key={item.id} item={item} />
            ))}
          </ul>
          <ul className="tech-marquee__group tech-marquee__group--clone" aria-hidden="true">
            {MARQUEE_ITEMS.map((item) => (
              <MarqueeChip key={`clone-${item.id}`} item={item} />
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        className="tech-marquee__toggle"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label={isPaused ? 'Play technology logo marquee' : 'Pause technology logo marquee'}
        title={isPaused ? 'Play' : 'Pause'}
      >
        {isPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
      </button>
    </section>
  );
}
