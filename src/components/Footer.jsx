import { ArrowUp, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { studioConfig } from '../assets/studioConfig';

const SOCIAL_ICONS = {
  Youtube,
  Instagram,
  Twitter,
  Linkedin,
};

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#recent-works', label: 'Recent Works' },
  { href: '#personal-details', label: 'Personal Details' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <a href="#home" className="nav-logo">
            <span className="nav-logo-badge" aria-hidden="true" />
            <span>{studioConfig.brand.name}</span>
          </a>

          <ul className="footer-nav">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>

          <div className="footer-socials">
            {studioConfig.socials.map((item) => {
              const Icon = SOCIAL_ICONS[item.icon] || Youtube;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-btn"
                  aria-label={item.name}
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {studioConfig.brand.copyrightYear} {studioConfig.brand.name}. All rights reserved. Crafted
            for cinematic visual storytelling.
          </p>

          <button type="button" className="back-to-top" onClick={scrollToTop}>
            <span>BACK TO TOP</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
