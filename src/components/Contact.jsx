import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { studioConfig } from '../assets/studioConfig';
import { fadeUpVariant } from '../animations/motionVariants';
import BookingModal from './BookingModal';

const SOCIAL_ICONS = {
  Youtube,
  Instagram,
  Twitter,
  Linkedin,
};

const PROJECT_TYPES = [
  'Reels & Shorts Editing',
  'Cinematic Video Editing',
  'YouTube Video Editing',
  'Promotional Video Editing',
  'Social Media Content',
  'Motion Graphics',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  projectType: '',
  message: '',
};

function WhatsAppOfficialIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.031 2C6.508 2 2.031 6.477 2.031 12c0 1.766.462 3.49 1.339 5.01L2 22l5.125-1.344A9.957 9.957 0 0 0 12.031 22C17.554 22 22.031 17.523 22.031 12S17.554 2 12.031 2zm5.822 14.132c-.244.688-1.425 1.314-1.969 1.394-.503.074-1.139.105-1.838-.118-.424-.135-.969-.316-1.665-.617-2.927-1.263-4.839-4.212-4.985-4.407-.146-.195-1.191-1.584-1.191-3.021 0-1.438.753-2.144 1.021-2.437.268-.293.584-.366.779-.366.195 0 .39.002.56.01.18.009.421-.068.659.503.244.585.829 2.022.902 2.169.073.146.122.317.024.512-.098.195-.146.317-.293.488-.146.171-.307.381-.439.512-.146.146-.299.305-.128.598.171.293.758 1.251 1.628 2.027 1.119.998 2.063 1.307 2.356 1.454.293.146.464.122.634-.073.171-.195.731-.854.926-1.147.195-.293.39-.244.659-.146.268.098 1.706.805 1.999.951.293.146.488.22.561.341.073.122.073.707-.171 1.395z" />
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const isWhatsAppReady = Boolean(studioConfig.brand.whatsappConfirmed);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.projectType) {
      nextErrors.projectType = 'Please choose a project type.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a few project details (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (status?.type === 'error') {
      setStatus(null);
    }
  };

  const buildWhatsAppMessage = () =>
    [
      'Hello rizzEdits!',
      'I am interested in your video editing services.',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Project Type: ${form.projectType}`,
      'Project Brief:',
      form.message.trim(),
      'I would like to discuss this project further. Thank you!',
    ].join('\n');

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    if (!isWhatsAppReady) {
      setStatus({
        type: 'error',
        message:
          'WhatsApp button is currently awaiting confirmation of a valid international WhatsApp number (with country code).',
      });
      return;
    }

    const encodedMessage = encodeURIComponent(buildWhatsAppMessage());
    const whatsappUrl = `https://wa.me/${studioConfig.brand.whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setStatus({
      type: 'info',
      message:
        'WhatsApp opened in a new tab with your pre-filled project details. Please review and send the message in WhatsApp.',
    });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="section-eyebrow">04 / Collaboration</span>
          <h2 className="section-title">Have a Project in Mind?</h2>
          <p className="section-subtitle">Let&apos;s create something extraordinary together.</p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info-card"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--accent-secondary)',
                  letterSpacing: '0.1em',
                }}
              >
                DIRECT STUDIO DESK
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  marginTop: '0.4rem',
                  marginBottom: '0.6rem',
                }}
              >
                Built for fast-moving creators &amp; brands.
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Share your footage link, target platform, and deadline. We handle narrative assembly,
                color grading, sound design, and final aspect ratios.
              </p>
            </div>

            <motion.div
              className="booking-desk-card"
              whileHover={{ y: -3, rotateX: 2, rotateY: -2 }}
              transition={{ duration: 0.25 }}
            >
              <div className="booking-desk-eyebrow">CALENDAR PROJECT BOOKING</div>
              <div className="booking-desk-title">Calendar-Based Project Booking</div>
              <p className="booking-desk-desc">
                Choose your preferred date and time to book your next creative project.
              </p>
              <div className="booking-desk-location">{studioConfig.brand.location}</div>

              <motion.button
                type="button"
                className="btn-book-project"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setBookingOpen(true)}
              >
                <Calendar size={17} />
                <span>Book Your Project</span>
              </motion.button>
            </motion.div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--text-muted)',
                  marginBottom: '0.75rem',
                }}
              >
                SOCIAL CHANNELS
              </div>
              <div className="contact-socials">
                {studioConfig.socials.map((item) => {
                  const Icon = SOCIAL_ICONS[item.icon] || Youtube;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="social-pill"
                    >
                      <Icon size={16} />
                      <span>{item.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            variants={fadeUpVariant}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className={`form-input ${errors.name ? 'has-error' : ''}`}
                  placeholder="Alex Rivera"
                  value={form.name}
                  onChange={handleChange('name')}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="alex@studio.com"
                  value={form.email}
                  onChange={handleChange('email')}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-type" className="form-label">
                Project Type
              </label>
              <select
                id="contact-type"
                className={`form-select ${errors.projectType ? 'has-error' : ''}`}
                value={form.projectType}
                onChange={handleChange('projectType')}
              >
                <option value="">Select a service...</option>
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.projectType && <span className="form-error">{errors.projectType}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Project Brief
              </label>
              <textarea
                id="contact-message"
                rows={4}
                className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                placeholder="Tell me about your footage, style references, and target delivery date..."
                value={form.message}
                onChange={handleChange('message')}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            {status && (
              <div
                className={`form-feedback ${status.type === 'error' ? 'is-error' : 'is-info'}`}
                role="status"
              >
                <p>{status.message}</p>
              </div>
            )}

            <motion.button
              type="submit"
              className={`btn-whatsapp-submit ${!isWhatsAppReady ? 'is-pending-confirm' : ''}`}
              aria-disabled={!isWhatsAppReady}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={{ alignSelf: 'flex-start' }}
            >
              <WhatsAppOfficialIcon size={18} />
              <span>Send via WhatsApp</span>
            </motion.button>
          </motion.form>
        </div>
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </section>
  );
}
