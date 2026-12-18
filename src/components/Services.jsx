import { motion } from 'framer-motion';
import { Film, Megaphone, Share2, Smartphone, Sparkles, Youtube } from 'lucide-react';
import { studioConfig } from '../assets/studioConfig';
import { cardScaleVariant, fadeUpVariant, staggerContainer } from '../animations/motionVariants';

const ICON_MAP = {
  Smartphone,
  Film,
  Youtube,
  Megaphone,
  Share2,
  Sparkles,
};

export default function Services() {
  const handleCardMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = -((y / rect.height) - 0.5) * 10;
    const ry = ((x / rect.width) - 0.5) * 12;

    card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="section-eyebrow">02 / Capabilities</span>
          <h2 className="section-title">Editing &amp; Motion Services</h2>
          <p className="section-subtitle">
            Tailored post-production workflows engineered for creators, agencies, and ambitious brands.
          </p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {studioConfig.services.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Film;
            return (
              <motion.div
                key={service.id}
                className="service-card-perspective"
                variants={cardScaleVariant}
              >
                <article
                  className="service-card"
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                >
                  <span className="service-index">0{index + 1}</span>
                  <div className="service-icon-box">
                    <Icon size={22} />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                  <span className="service-tag">{service.spec}</span>
                </article>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
