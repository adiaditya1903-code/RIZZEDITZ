import { useState } from 'react';
import { motion } from 'framer-motion';
import { AudioLines, Clapperboard, Scissors, Sparkles } from 'lucide-react';
import { studioConfig } from '../assets/studioConfig';
import { fadeUpVariant } from '../animations/motionVariants';

const PILLAR_ICONS = {
  Scissors,
  AudioLines,
  Sparkles,
  Clapperboard,
};

export default function About() {
  const { about } = studioConfig;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <motion.div
          className="about-copy"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <h2 className="section-title">{about.heading}</h2>
          </div>

          <p className="about-paragraph">{about.description}</p>

          <div className="about-pillars">
            {about.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Sparkles;
              return (
                <motion.div
                  key={pillar.title}
                  className="about-pillar"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="about-pillar-head">
                    <span className="about-pillar-icon" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <h3 className="about-pillar-title">{pillar.title}</h3>
                  </div>
                  <p className="about-pillar-desc">{pillar.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          custom={0.12}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          style={{ perspective: '1100px' }}
        >
          <div
            className="about-suite-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="about-suite-header">
              <div className="suite-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>{about.previewClip.title}</span>
              <span style={{ color: 'var(--accent-secondary)' }}>{about.previewClip.fps}</span>
            </div>

            <div className="about-preview-viewport">
              <video
                className="about-preview-video"
                src={about.previewClip.video}
                poster={about.previewClip.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <div className="about-preview-overlay">
                <span className="about-hud-badge">
                  <span className="loader-rec-dot" style={{ width: 7, height: 7 }} />
                  LIVE SUITE PREVIEW
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  LUT: KODAK 2383 · ACEScct
                </span>
              </div>
            </div>

            <div className="about-timeline-bars" aria-hidden="true">
              <div className="nle-track">
                <span className="nle-clip c1" />
                <span className="nle-clip c2" />
                <span className="nle-clip c3" />
              </div>
              <div className="nle-track">
                <span className="nle-clip c4" />
                <span className="nle-clip c5" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
