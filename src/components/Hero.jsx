import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Film, Play } from 'lucide-react';
import { studioConfig } from '../assets/studioConfig';
import { useMagnetic } from '../animations/useMagnetic';

const TIMELINE_MARKERS = [
  '00:00:12:04 · COLOR GRADE',
  'SPEED RAMP · 120FPS',
  'DOLBY SOUND DESIGN',
  '3D CAMERA TRACKING',
  'KINETIC TYPOGRAPHY',
  '4K PRO-RES MASTER',
];

const HERO_PARTICLES = [
  { top: '14%', left: '8%', size: 4, delay: '0s', duration: '7s' },
  { top: '26%', left: '42%', size: 3, delay: '1.2s', duration: '8.5s' },
  { top: '72%', left: '16%', size: 5, delay: '0.6s', duration: '9s' },
  { top: '82%', left: '46%', size: 3, delay: '2.1s', duration: '7.5s' },
  { top: '18%', left: '78%', size: 4, delay: '1.4s', duration: '8s' },
  { top: '64%', left: '88%', size: 5, delay: '0.4s', duration: '9.5s' },
  { top: '42%', left: '54%', size: 3, delay: '1.8s', duration: '7.2s' },
  { top: '86%', left: '74%', size: 4, delay: '2.6s', duration: '8.8s' },
];

export default function Hero() {
  const primaryMagnetic = useMagnetic(0.22);
  const secondaryMagnetic = useMagnetic(0.22);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const scrollTo = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleVisualMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  const handleVisualLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <>
      <section id="home" className="hero-section">
        {/* Subtle animated background particles */}
        <div className="hero-particles" aria-hidden="true">
          {HERO_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="hero-particle"
              style={{
                top: p.top,
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>

        <div className="hero-vignette" aria-hidden="true" />

        <div className="container hero-grid">
          {/* LEFT SIDE */}
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-status-chip">
              <span className="hero-status-dot" />
              <span>{studioConfig.brand.name}</span>
            </div>

            <span className="hero-brand-tag">Crafting Visual Experiences</span>

            <h1 className="hero-heading">
              I Turn Your Ideas Into{' '}
              <span className="hero-heading-accent">Visual Stories.</span>
            </h1>

            <p className="hero-supporting">
              Creative Video Editor | Cinematic Edits | Reels &amp; Content Creation
            </p>

            <div className="hero-actions">
              <motion.button
                type="button"
                className="btn-primary"
                ref={primaryMagnetic.ref}
                style={primaryMagnetic.style}
                onMouseMove={primaryMagnetic.onMouseMove}
                onMouseLeave={primaryMagnetic.onMouseLeave}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('recent-works')}
              >
                <Play size={16} fill="currentColor" />
                Explore My Work
              </motion.button>

              <motion.button
                type="button"
                className="btn-secondary"
                ref={secondaryMagnetic.ref}
                style={secondaryMagnetic.style}
                onMouseMove={secondaryMagnetic.onMouseMove}
                onMouseLeave={secondaryMagnetic.onMouseLeave}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('contact')}
              >
                Let&apos;s Collaborate
                <ArrowRight size={16} />
              </motion.button>
            </div>

            <div className="hero-hud-row">
              {studioConfig.heroStats.map((stat) => (
                <div key={stat.label} className="hero-hud-item">
                  <span className="hero-hud-value">{stat.value}</span>
                  <span className="hero-hud-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            className="hero-visual-col"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="hero-visual-stage"
              onMouseMove={handleVisualMove}
              onMouseLeave={handleVisualLeave}
            >
              <div className="hero-purple-aura" aria-hidden="true" />

              <div
                className="hero-frame-float"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                <div className="hero-image-frame">
                  <img
                    src="/images/hero-editor.jpg"
                    alt="rizzEdits creative video editor working at a multi-screen cinematic workstation"
                    className="hero-editor-img"
                    decoding="async"
                  />
                  <div className="hero-image-overlay" aria-hidden="true" />
                </div>

                {/* Floating small 3D video interface elements */}
                <div className="hero-float-chip hero-float-chip-top" aria-hidden="true">
                  <span className="hero-status-dot" />
                  <span>4K · 60FPS TIMELINE</span>
                </div>

                <div className="hero-float-timeline" aria-hidden="true">
                  <div className="hero-float-timeline-head">
                    <span className="hero-float-play-badge">
                      <Film size={12} />
                    </span>
                    <span className="hero-float-tc">00:18:24</span>
                  </div>
                  <div className="hero-float-tracks">
                    <span className="ht-bar t1" />
                    <span className="ht-bar t2" />
                    <span className="ht-bar t3" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="timeline-strip-wrap" aria-hidden="true">
        <div className="timeline-strip-inner">
          {[...TIMELINE_MARKERS, ...TIMELINE_MARKERS].map((item, idx) => (
            <span key={idx} className="timeline-chip">
              <span className="timeline-chip-key" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
