import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Clapperboard, Instagram, MessageCircle, Sparkles, User } from 'lucide-react';
import { studioConfig } from '../assets/studioConfig';
import { fadeUpVariant } from '../animations/motionVariants';

export default function PersonalDetails() {
  const { personalDetails, brand } = studioConfig;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleCardMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 8 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const details = [
    {
      icon: User,
      label: 'Name',
      value: personalDetails.name,
    },
    {
      icon: Clapperboard,
      label: 'Brand',
      value: personalDetails.brand,
    },
    {
      icon: Briefcase,
      label: 'Profession',
      value: personalDetails.profession,
    },
    {
      icon: Sparkles,
      label: 'Specialization',
      value: personalDetails.specialization,
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: personalDetails.instagramHandle,
      href: personalDetails.instagramUrl,
    },
  ];

  return (
    <section id="personal-details" className="section personal-section">
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="section-eyebrow">{personalDetails.subtitle}</span>
          <h2 className="section-title">{personalDetails.title}</h2>
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          style={{ perspective: '1200px' }}
        >
          <div
            className="personal-card"
            onMouseMove={handleCardMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="personal-photo-col">
              <div className="personal-photo-frame">
                <img
                  src={personalDetails.photo}
                  alt={`${personalDetails.name} — ${personalDetails.brand}`}
                  className="personal-photo-img"
                  loading="lazy"
                  decoding="async"
                />
                <span className="personal-photo-badge">
                  <span className="hero-status-dot" />
                  <span>{personalDetails.brand}</span>
                </span>
              </div>
              <span className="personal-photo-hint">
                Placeholder photo — replace <code>public/images/profile-photo.svg</code> anytime
              </span>
            </div>

            <div className="personal-info-col">
              <div className="personal-header-block">
                <h3 className="personal-name">{personalDetails.name}</h3>
                <p className="personal-role">{personalDetails.profession}</p>
              </div>

              <p className="personal-intro">{personalDetails.intro}</p>

              <div className="personal-details-grid">
                {details.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="personal-detail-item">
                      <span className="personal-detail-icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <div className="personal-detail-text">
                        <span className="personal-detail-label">{item.label}</span>
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="personal-detail-link"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="personal-detail-value">{item.value}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="personal-actions">
                <a
                  href={personalDetails.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <Instagram size={16} />
                  {personalDetails.instagramHandle}
                </a>

                <a
                  href={`https://wa.me/${brand.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={16} />
                  WhatsApp Chat
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
